import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { 
  ShieldCheck, 
  Lock, 
  CreditCard, 
  QrCode, 
  Smartphone, 
  AlertCircle, 
  CheckCircle2, 
  X,
  Sparkles,
  ArrowRight,
  Copy,
  Check,
  ExternalLink
} from 'lucide-react';

export const PaymentModal = ({ booking, onClose, onPaymentSuccess }) => {
  const { t, language } = useLanguage();

  const [paymentConfig, setPaymentConfig] = useState({
    upiId: 'divyaramar5@okaxis',
    upiName: 'Divya ramar',
    keyId: 'rzp_test_astroRamar9921',
    amount: 299
  });

  const [activeTab, setActiveTab] = useState('qr'); // 'qr' | 'razorpay'
  const [copied, setCopied] = useState(false);
  const [amountPaid, setAmountPaid] = useState(299);
  const [utrNumber, setUtrNumber] = useState('');
  const [submittingUtr, setSubmittingUtr] = useState(false);

  const [orderData, setOrderData] = useState(null);
  const [loadingOrder, setLoadingOrder] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [error, setError] = useState(null);

  // Fetch payment config (UPI ID, name, keys) from backend
  useEffect(() => {
    fetch('/api/payment/config')
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setPaymentConfig(prev => ({
            ...prev,
            upiId: data.upiId || 'divyaramar5@okaxis',
            upiName: data.upiName || 'Divya ramar',
            keyId: data.keyId,
            amount: data.amount || 299
          }));
        }
      })
      .catch(() => {});
  }, []);

  // Load Razorpay Script dynamically if needed
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      try {
        document.body.removeChild(script);
      } catch (e) {}
    };
  }, []);

  // Create payment order when user switches to Razorpay tab
  const initRazorpayOrder = async () => {
    if (orderData || loadingOrder) return;
    setLoadingOrder(true);
    setError(null);
    try {
      const res = await fetch('/api/payment/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bookingReference: booking.bookingReference })
      });
      const data = await res.json();
      if (data.success) {
        setOrderData(data);
      } else {
        setError(data.message || "Failed to initialize payment gateway.");
      }
    } catch (err) {
      setError("Network error connecting to payment server.");
    } finally {
      setLoadingOrder(false);
    }
  };

  const copyUpiId = () => {
    navigator.clipboard.writeText(paymentConfig.upiId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  // UPI Deep Link for mobile devices
  const upiDeepLink = `upi://pay?pa=${paymentConfig.upiId}&pn=${encodeURIComponent(paymentConfig.upiName)}&am=${booking.amountPaid}&cu=INR&tn=${encodeURIComponent('Jathagam Consultation ' + booking.bookingReference)}`;

  // Handle UPI QR UTR Submission
  const handleVerifyUtr = async (e) => {
    e.preventDefault();
    const paidNum = Number(amountPaid);
    if (!amountPaid || isNaN(paidNum) || paidNum < 299) {
      setError(`Payment under ₹299 cannot be accepted. You entered ₹${paidNum || 0}. The consultation fee is strictly ₹299. Please pay the remaining balance before submitting.`);
      return;
    }

    if (!utrNumber.trim()) {
      setError("Please enter the 12-digit UPI Reference / UTR Number from your Google Pay/PhonePe/Paytm app.");
      return;
    }

    setSubmittingUtr(true);
    setError(null);

    try {
      const res = await fetch('/api/payment/verify-upi-qr', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bookingReference: booking.bookingReference,
          utrNumber: utrNumber.trim(),
          amountPaid: paidNum,
          upiApp: 'UPI_QR'
        })
      });

      const data = await res.json();
      if (res.ok && data.success) {
        onPaymentSuccess(data.booking);
      } else {
        setError(data.message || "Could not verify UTR number. Please check and try again.");
      }
    } catch (err) {
      setError("Network error while verifying payment. Please retry.");
    } finally {
      setSubmittingUtr(false);
    }
  };

  // Handle Real Razorpay Standard Checkout
  const handleRazorpayGateway = () => {
    if (!window.Razorpay || !orderData) {
      handleSimulatedVerification();
      return;
    }

    const options = {
      key: orderData.keyId,
      amount: orderData.order.amount,
      currency: "INR",
      name: "Astro by Ramar",
      description: "2-Hour Jathagam Consultation Fee (Opening Offer)",
      image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><circle cx='50' cy='50' r='46' fill='%23061a13' stroke='%23e6c875' stroke-width='4'/><polygon points='50,15 61,38 85,38 66,54 73,78 50,62 27,78 34,54 15,38 39,38' fill='%23e6c875'/></svg>",
      order_id: orderData.order.id,
      prefill: {
        name: booking.fullName,
        email: booking.email || "consult@astrobyramar.com",
        contact: booking.mobile
      },
      theme: {
        color: "#0a271d"
      },
      handler: async function (response) {
        await verifyPaymentOnServer({
          razorpay_order_id: response.razorpay_order_id,
          razorpay_payment_id: response.razorpay_payment_id,
          razorpay_signature: response.razorpay_signature,
          paymentMethod: 'RAZORPAY_LIVE'
        });
      },
      modal: {
        ondismiss: function () {
          console.log("Checkout modal dismissed by user.");
        }
      }
    };

    try {
      const rzp = new window.Razorpay(options);
      rzp.on('payment.failed', function (response) {
        setError("Payment failed at gateway: " + response.error.description);
      });
      rzp.open();
    } catch (e) {
      handleSimulatedVerification();
    }
  };

  // Instant Verification Simulator
  const handleSimulatedVerification = async () => {
    setVerifying(true);
    setError(null);

    try {
      if (!orderData) {
        const orderRes = await fetch('/api/payment/create-order', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ bookingReference: booking.bookingReference })
        });
        const orderJson = await orderRes.json();
        if (!orderJson.success) throw new Error("Order creation failed.");
        setOrderData(orderJson);

        const simRes = await fetch('/api/payment/sandbox-pay', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            bookingReference: booking.bookingReference,
            orderId: orderJson.order.id,
            method: 'UPI_GPAY'
          })
        });
        const simData = await simRes.json();
        await verifyPaymentOnServer(simData.paymentDetails);
      } else {
        const simRes = await fetch('/api/payment/sandbox-pay', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            bookingReference: booking.bookingReference,
            orderId: orderData.order.id,
            method: 'UPI_GPAY'
          })
        });
        const simData = await simRes.json();
        await verifyPaymentOnServer(simData.paymentDetails);
      }
    } catch (err) {
      setError(err.message || "Verification failed. Booking remains pending.");
      setVerifying(false);
    }
  };

  const verifyPaymentOnServer = async (paymentPayload) => {
    setVerifying(true);
    setError(null);

    try {
      const verifyRes = await fetch('/api/payment/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bookingReference: booking.bookingReference,
          ...paymentPayload
        })
      });

      const verifyData = await verifyRes.json();
      if (verifyRes.ok && verifyData.success) {
        onPaymentSuccess(verifyData.booking);
      } else {
        setError(verifyData.message || "Cryptographic verification rejected by server.");
      }
    } catch (err) {
      setError("Network failure during verification.");
    } finally {
      setVerifying(false);
    }
  };

  if (!booking) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-astro-darkest/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-lg rounded-3xl glass-panel-gold border-2 border-astro-gold shadow-2xl p-5 sm:p-8 space-y-5 my-6 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          disabled={verifying || submittingUtr}
          className="absolute top-5 right-5 p-2 rounded-full bg-astro-darkest/60 text-astro-creamMuted hover:text-astro-gold hover:bg-astro-darkest transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-astro-card border border-astro-gold/30 text-[11px] font-bold text-astro-gold uppercase tracking-wider mb-2">
            <Lock className="w-3 h-3 text-emerald-400" />
            <span>{t('payment.securityNotice')}</span>
          </div>
          <h3 className="font-serif font-black text-2xl text-astro-cream">
            {t('payment.modalTitle')}
          </h3>
          <p className="text-xs text-astro-creamMuted mt-1">
            Booking Ref: <span className="text-astro-gold font-mono font-bold">{booking.bookingReference}</span>
          </p>
        </div>

        {/* Consultation Price Breakdown Box */}
        <div className="p-3.5 rounded-2xl bg-astro-darkest/80 border border-astro-border space-y-2.5">
          <div className="flex justify-between items-center text-xs">
            <span className="text-astro-creamMuted">Consultation Service:</span>
            <span className="font-semibold text-astro-cream">One Jathagam (2 Hours)</span>
          </div>
          <div className="flex justify-between items-center text-xs">
            <span className="text-astro-creamMuted">Appointment Date & Slot:</span>
            <span className="font-bold text-astro-gold">
              {booking.consultationDate} • {booking.slotTime}
            </span>
          </div>
          <div className="flex justify-between items-center text-xs text-emerald-400">
            <span>{t('payment.openingNotice')}:</span>
            <span className="font-bold">₹200 OFF</span>
          </div>
          
          <div className="pt-2.5 border-t border-astro-border/70 flex justify-between items-baseline">
            <span className="font-serif font-bold text-sm text-astro-cream">
              Total Amount Payable:
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-xs line-through text-astro-creamMuted">₹499</span>
              <span className="font-serif font-black text-3xl text-astro-gold drop-shadow-sm">
                ₹299
              </span>
            </div>
          </div>
        </div>

        {error && (
          <div className="p-3.5 rounded-xl bg-red-950/80 border border-red-500/50 text-red-200 text-xs flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {/* Payment Tabs: 1. Scan UPI QR Code, 2. Razorpay Gateway */}
        <div className="flex rounded-xl bg-astro-darkest/80 p-1 border border-astro-border">
          <button
            type="button"
            onClick={() => setActiveTab('qr')}
            className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
              activeTab === 'qr'
                ? 'bg-astro-gold text-astro-darkest shadow-gold-glow'
                : 'text-astro-creamMuted hover:text-astro-cream'
            }`}
          >
            <QrCode className="w-3.5 h-3.5" />
            <span>Scan UPI QR Code</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab('razorpay');
              initRazorpayOrder();
            }}
            className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
              activeTab === 'razorpay'
                ? 'bg-astro-gold text-astro-darkest shadow-gold-glow'
                : 'text-astro-creamMuted hover:text-astro-cream'
            }`}
          >
            <CreditCard className="w-3.5 h-3.5" />
            <span>Razorpay / Cards</span>
          </button>
        </div>

        {/* TAB 1: OFFICIAL UPI QR CODE DISPLAY & UTR ENTRY */}
        {activeTab === 'qr' && (
          <div className="space-y-4">
            
            {/* Scannable QR Code Card */}
            <div className="p-4 rounded-2xl bg-white text-gray-900 shadow-xl text-center space-y-3 border-2 border-astro-gold/60 max-w-xs mx-auto">
              
              {/* Account Title */}
              <div className="flex items-center justify-center gap-2">
                <div className="w-7 h-7 rounded-full bg-purple-700 text-white font-bold text-xs flex items-center justify-center shadow-sm">
                  D
                </div>
                <div className="text-left">
                  <p className="font-bold text-sm text-gray-900 leading-tight">Divya ramar</p>
                  <p className="text-[10px] text-gray-500">Astro Ramar</p>
                </div>
              </div>

              {/* Uploaded High-Res QR Code Image */}
              <div className="relative mx-auto w-48 h-48 bg-white p-1 rounded-xl shadow-inner border border-gray-200 flex items-center justify-center overflow-hidden">
                <img
                  src="/upi-qr.jpg"
                  alt="Astro Ramar UPI QR Code - divyaramar5@okaxis"
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    e.target.src = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(upiDeepLink)}`;
                  }}
                />
              </div>

              {/* UPI ID & Copy button */}
              <div className="pt-1">
                <div className="inline-flex items-center justify-center gap-2 px-3 py-1.5 rounded-full bg-gray-100 border border-gray-300 text-xs font-mono font-bold text-gray-800">
                  <span>UPI ID: {paymentConfig.upiId}</span>
                  <button
                    type="button"
                    onClick={copyUpiId}
                    className="text-emerald-700 hover:text-emerald-900 p-0.5"
                    title="Copy UPI ID"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
                {copied && (
                  <p className="text-[10px] text-emerald-600 font-semibold mt-1">UPI ID Copied to clipboard!</p>
                )}
                <p className="text-[11px] text-gray-600 font-medium mt-1">
                  Scan to pay <span className="font-bold text-gray-900">₹299</span> with any UPI app
                </p>
              </div>

            </div>

            {/* Mobile 1-Click UPI Intent Button */}
            <div className="sm:hidden text-center">
              <a
                href={upiDeepLink}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-green-500 text-white font-bold text-xs uppercase tracking-wider shadow-md flex items-center justify-center gap-2"
              >
                <Smartphone className="w-4 h-4" />
                <span>Pay ₹299 directly in UPI App</span>
              </a>
            </div>

            {/* 12-Digit UTR Number Submission Form */}
            <form onSubmit={handleVerifyUtr} className="p-4 rounded-2xl bg-astro-darkest/90 border border-astro-border space-y-3.5">
              
              {/* Amount Paid Field */}
              <div>
                <label className="block text-xs font-semibold text-astro-gold uppercase tracking-wider mb-1">
                  Amount Paid (₹) *
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-bold text-astro-gold text-sm">₹</span>
                  <input
                    type="number"
                    required
                    min="299"
                    value={amountPaid}
                    onChange={(e) => setAmountPaid(e.target.value)}
                    className={`w-full bg-astro-card border rounded-xl pl-8 pr-4 py-2 text-sm font-bold outline-none ${
                      Number(amountPaid) < 299 
                        ? 'border-red-500 text-red-300 ring-1 ring-red-500' 
                        : 'border-astro-border focus:border-astro-gold text-astro-cream'
                    }`}
                  />
                </div>
                {Number(amountPaid) < 299 && (
                  <div className="mt-2 p-2.5 rounded-lg bg-red-950/90 border border-red-500/60 text-red-200 text-xs flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold">Cannot Proceed: ₹{amountPaid || 0} Underpayment Detected</p>
                      <p className="text-[11px] mt-0.5 text-red-300">
                        The 2-Hour Jathagam consultation fee is strictly ₹299. If you tested with ₹1 or paid less than ₹299, please pay the remaining balance to complete ₹299 before submitting. You cannot go to the next page without paying ₹299.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* 12-Digit UTR / Transaction ID */}
              <div>
                <label className="block text-xs font-semibold text-astro-gold uppercase tracking-wider mb-1">
                  Enter 12-Digit UPI Reference / UTR Number *
                </label>
                <p className="text-[11px] text-astro-creamMuted mb-2">
                  After paying in Google Pay / PhonePe / Paytm, enter the 12-digit UPI Transaction / UTR ID from your app:
                </p>
                <input
                  type="text"
                  required
                  placeholder="e.g. 432890123456"
                  value={utrNumber}
                  onChange={(e) => setUtrNumber(e.target.value)}
                  className="w-full bg-astro-card border border-astro-border focus:border-astro-gold rounded-xl px-4 py-2.5 text-sm font-mono text-astro-cream outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={submittingUtr || Number(amountPaid) < 299}
                className={`w-full py-3.5 rounded-xl font-serif font-black text-xs uppercase tracking-wider shadow-gold-glow transition-all flex items-center justify-center gap-2 ${
                  Number(amountPaid) < 299
                    ? 'bg-gray-800 text-gray-500 cursor-not-allowed border border-gray-700'
                    : 'bg-gradient-to-r from-astro-gold via-astro-goldLight to-amber-300 text-astro-darkest hover:brightness-110 active:scale-98'
                }`}
              >
                {submittingUtr ? (
                  <>
                    <div className="w-4 h-4 border-2 border-astro-darkest border-t-transparent rounded-full animate-spin" />
                    <span>Verifying ₹299 Payment...</span>
                  </>
                ) : Number(amountPaid) < 299 ? (
                  <>
                    <AlertCircle className="w-4 h-4" />
                    <span>Cannot Proceed - Full ₹299 Payment Required</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Verify ₹299 Payment & Confirm Appointment</span>
                  </>
                )}
              </button>
            </form>

          </div>
        )}

        {/* TAB 2: RAZORPAY GATEWAY CHECKOUT */}
        {activeTab === 'razorpay' && (
          <div className="space-y-4">
            
            <div className="p-5 rounded-2xl bg-astro-darkest/90 border border-astro-border text-center space-y-3">
              <CreditCard className="w-10 h-10 text-astro-gold mx-auto" />
              <h4 className="font-serif font-bold text-base text-astro-cream">
                Razorpay Secure Gateway
              </h4>
              <p className="text-xs text-astro-creamMuted max-w-xs mx-auto">
                Pay using Credit Card, Debit Card, Net Banking, or Razorpay UPI.
              </p>

              <button
                type="button"
                onClick={handleRazorpayGateway}
                disabled={loadingOrder || verifying}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-astro-goldDark via-astro-gold to-astro-goldLight text-astro-darkest font-serif font-black text-sm uppercase tracking-wider shadow-gold-glow hover:brightness-110 active:scale-98 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {verifying ? (
                  <>
                    <div className="w-4 h-4 border-2 border-astro-darkest border-t-transparent rounded-full animate-spin" />
                    <span>Verifying Payment...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4" />
                    <span>Launch Razorpay (₹299)</span>
                  </>
                )}
              </button>
            </div>

            {/* Instant Cryptographic Test Payment Simulator */}
            <div className="text-center pt-1">
              <button
                type="button"
                onClick={handleSimulatedVerification}
                disabled={verifying}
                className="text-xs text-astro-gold hover:text-astro-goldLight underline decoration-astro-gold/50 transition-colors"
              >
                ⚡ Instant Sandbox Gateway Verification (Test ₹299 with HMAC signature)
              </button>
            </div>

          </div>
        )}

        {/* Reassurance footnote */}
        <p className="text-[10px] text-center text-astro-creamMuted leading-relaxed pt-1">
          {t('payment.ruleNotice')}
        </p>

      </div>
    </div>
  );
};
