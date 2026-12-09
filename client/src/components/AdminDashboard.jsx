import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { 
  Shield, 
  Lock, 
  Users, 
  Calendar, 
  Clock, 
  DollarSign, 
  CheckCircle, 
  XCircle, 
  AlertCircle, 
  Plus, 
  Trash2, 
  Edit3, 
  Search, 
  X, 
  Eye, 
  ExternalLink, 
  Check, 
  RefreshCw,
  LogOut,
  Sparkles,
  ToggleLeft,
  ToggleRight
} from 'lucide-react';

export const AdminDashboard = ({ isOpen, onClose }) => {
  const { t, language } = useLanguage();

  const [token, setToken] = useState(() => sessionStorage.getItem('astro_admin_token') || null);
  const [adminUser, setAdminUser] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem('astro_admin_user') || 'null');
    } catch (e) {
      return null;
    }
  });

  // Login form state
  const [loginForm, setLoginForm] = useState({
    username: 'admin@astrobyramar.com',
    password: 'RamarAstro@2026'
  });
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState(null);

  // Dashboard Data State
  const [activeTab, setActiveTab] = useState('bookings'); // 'bookings' | 'slots' | 'dates' | 'pricing'
  const [stats, setStats] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [slots, setSlots] = useState([]);
  const [blockedDates, setBlockedDates] = useState([]);
  const [settings, setSettings] = useState(null);
  const [loadingData, setLoadingData] = useState(false);

  // Filters & Search
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  // Customer Birth Details Modal
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [editStatus, setEditStatus] = useState('');
  const [editPaymentStatus, setEditPaymentStatus] = useState('');
  const [editMeetLink, setEditMeetLink] = useState('');
  const [editNotes, setEditNotes] = useState('');
  const [savingBooking, setSavingBooking] = useState(false);

  // Slot Form
  const [newSlotTime, setNewSlotTime] = useState('');
  const [newSlotLabel, setNewSlotLabel] = useState('');

  // Date Blocker Form
  const [blockDate, setBlockDate] = useState('');
  const [blockReason, setBlockReason] = useState('');

  // Pricing Form
  const [pricingForm, setPricingForm] = useState({
    openingOfferActive: true,
    regularPrice: 499,
    offerPrice: 299,
    upiId: 'astroramar@okaxis'
  });
  const [savingSettings, setSavingSettings] = useState(false);
  const [settingsSuccess, setSettingsSuccess] = useState(false);

  // Handle Login
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginLoading(true);
    setLoginError(null);

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginForm)
      });
      const data = await res.json();

      if (res.ok && data.success) {
        setToken(data.token);
        setAdminUser(data.admin);
        sessionStorage.setItem('astro_admin_token', data.token);
        sessionStorage.setItem('astro_admin_user', JSON.stringify(data.admin));
      } else {
        setLoginError(data.message || "Invalid credentials.");
      }
    } catch (err) {
      setLoginError("Server network failure. Please verify backend is running.");
    } finally {
      setLoginLoading(false);
    }
  };

  // Handle Logout
  const handleLogout = () => {
    setToken(null);
    setAdminUser(null);
    sessionStorage.removeItem('astro_admin_token');
    sessionStorage.removeItem('astro_admin_user');
  };

  // Fetch Dashboard Data
  const fetchAllData = async () => {
    if (!token) return;
    setLoadingData(true);

    try {
      const headers = { 'Authorization': `Bearer ${token}` };

      const [statsRes, bookingsRes, slotsRes, datesRes, settingsRes] = await Promise.all([
        fetch('/api/admin/overview', { headers }),
        fetch(`/api/admin/bookings?status=${statusFilter}&search=${encodeURIComponent(searchTerm)}`, { headers }),
        fetch('/api/admin/slots', { headers }),
        fetch('/api/admin/blocked-dates', { headers }),
        fetch('/api/admin/settings', { headers }),
      ]);

      if (statsRes.status === 401) {
        handleLogout();
        return;
      }

      const statsData = await statsRes.json();
      const bookingsData = await bookingsRes.json();
      const slotsData = await slotsRes.json();
      const datesData = await datesRes.json();
      const settingsData = await settingsRes.json();

      if (statsData.success) setStats(statsData.stats);
      if (bookingsData.success) setBookings(bookingsData.bookings);
      if (slotsData.success) setSlots(slotsData.slots);
      if (datesData.success) setBlockedDates(datesData.blockedDates);
      if (settingsData.success) {
        setSettings(settingsData.settings);
        setPricingForm({
          openingOfferActive: settingsData.settings.openingOfferActive,
          regularPrice: settingsData.settings.regularPrice,
          offerPrice: settingsData.settings.offerPrice,
          upiId: settingsData.settings.upiId || 'astroramar@okaxis'
        });
      }
    } catch (err) {
      console.error("Error fetching admin dashboard data:", err);
    } finally {
      setLoadingData(false);
    }
  };

  useEffect(() => {
    if (isOpen && token) {
      fetchAllData();
    }
  }, [isOpen, token, statusFilter, searchTerm]);

  // Open booking details modal
  const handleOpenBookingDetails = (b) => {
    setSelectedBooking(b);
    setEditStatus(b.status || 'SCHEDULED');
    setEditPaymentStatus(b.paymentStatus || 'PENDING');
    setEditMeetLink(b.meetingLink || '');
    setEditNotes(b.consultationNotes || '');
  };

  // Save Booking Edits
  const handleSaveBooking = async () => {
    if (!selectedBooking) return;
    setSavingBooking(true);

    try {
      const res = await fetch(`/api/admin/bookings/${selectedBooking.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          status: editStatus,
          paymentStatus: editPaymentStatus,
          meetingLink: editMeetLink,
          consultationNotes: editNotes
        })
      });

      const data = await res.json();
      if (data.success) {
        setSelectedBooking(null);
        fetchAllData();
      }
    } catch (err) {
      alert("Failed to update booking.");
    } finally {
      setSavingBooking(false);
    }
  };

  // Add Slot
  const handleAddSlot = async (e) => {
    e.preventDefault();
    if (!newSlotTime.trim()) return;

    try {
      const res = await fetch('/api/admin/slots', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          time: newSlotTime,
          label: newSlotLabel || "2-Hour Consultation"
        })
      });
      const data = await res.json();
      if (data.success) {
        setNewSlotTime('');
        setNewSlotLabel('');
        fetchAllData();
      }
    } catch (e) {
      alert("Error adding slot.");
    }
  };

  // Toggle Slot Active
  const handleToggleSlot = async (id, currentActive) => {
    try {
      await fetch(`/api/admin/slots/${id}/toggle`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ active: !currentActive })
      });
      fetchAllData();
    } catch (e) {}
  };

  // Delete Slot
  const handleDeleteSlot = async (id) => {
    if (!confirm("Are you sure you want to remove this consultation slot timing?")) return;
    try {
      await fetch(`/api/admin/slots/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      fetchAllData();
    } catch (e) {}
  };

  // Add Blocked Date
  const handleAddBlockedDate = async (e) => {
    e.preventDefault();
    if (!blockDate) return;

    try {
      await fetch('/api/admin/blocked-dates', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          date: blockDate,
          reason: blockReason || "Temple Rituals / Holiday"
        })
      });
      setBlockDate('');
      setBlockReason('');
      fetchAllData();
    } catch (e) {}
  };

  // Remove Blocked Date
  const handleRemoveBlockedDate = async (date) => {
    try {
      await fetch(`/api/admin/blocked-dates/${date}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      fetchAllData();
    } catch (e) {}
  };

  // Save Pricing & Offer Settings
  const handleSavePricing = async (e) => {
    e.preventDefault();
    setSavingSettings(true);
    setSettingsSuccess(false);

    try {
      const res = await fetch('/api/admin/settings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(pricingForm)
      });
      const data = await res.json();
      if (data.success) {
        setSettingsSuccess(true);
        setTimeout(() => setSettingsSuccess(false), 3000);
        fetchAllData();
      }
    } catch (e) {
      alert("Error saving settings.");
    } finally {
      setSavingSettings(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-astro-darkest/90 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-6xl rounded-3xl bg-astro-dark border-2 border-astro-gold/40 shadow-2xl p-6 sm:p-8 space-y-6 my-6 min-h-[80vh] flex flex-col justify-between">
        
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-astro-border/80 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-astro-card border border-astro-gold text-astro-gold flex items-center justify-center shadow-gold-glow">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-serif font-black text-xl sm:text-2xl text-astro-cream">
                {t('admin.title')}
              </h2>
              <p className="text-xs text-astro-creamMuted">
                {t('admin.subtitle')} • Ramar Guruji Portal
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {token && (
              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-red-500/40 text-red-300 hover:bg-red-950/40 text-xs font-semibold transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>{t('admin.logoutBtn')}</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-astro-darkest text-astro-creamMuted hover:text-astro-gold transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Not Logged In -> Show Login Form */}
        {!token ? (
          <div className="max-w-md mx-auto my-auto w-full p-8 rounded-2xl glass-panel-gold border border-astro-gold/40 space-y-6">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-full bg-astro-card border border-astro-gold text-astro-gold flex items-center justify-center mx-auto shadow-sm">
                <Lock className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-bold text-xl text-astro-cream">
                {t('admin.loginTitle')}
              </h3>
              <p className="text-xs text-astro-creamMuted">
                Enter your administrative credentials to manage consultations.
              </p>
            </div>

            {loginError && (
              <div className="p-3 rounded-xl bg-red-950/80 border border-red-500/50 text-red-200 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-astro-gold mb-1.5">
                  {t('admin.usernameLabel')}
                </label>
                <input
                  type="text"
                  required
                  value={loginForm.username}
                  onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
                  className="w-full bg-astro-darkest/90 border border-astro-border focus:border-astro-gold rounded-xl px-4 py-2.5 text-sm text-astro-cream outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-astro-gold mb-1.5">
                  {t('admin.passwordLabel')}
                </label>
                <input
                  type="password"
                  required
                  value={loginForm.password}
                  onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                  className="w-full bg-astro-darkest/90 border border-astro-border focus:border-astro-gold rounded-xl px-4 py-2.5 text-sm text-astro-cream outline-none"
                />
              </div>

              <div className="p-2.5 rounded-lg bg-astro-card border border-astro-border text-[11px] text-astro-creamMuted">
                Default: <span className="text-astro-gold">admin@astrobyramar.com</span> / <span className="text-astro-gold">RamarAstro@2026</span>
              </div>

              <button
                type="submit"
                disabled={loginLoading}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-astro-gold to-astro-goldLight text-astro-darkest font-serif font-bold text-xs uppercase tracking-wider shadow-gold-glow hover:brightness-110 active:scale-98 transition-all flex items-center justify-center gap-2"
              >
                {loginLoading ? "Verifying..." : t('admin.loginBtn')}
              </button>
            </form>
          </div>
        ) : (
          /* Authenticated Dashboard Content */
          <div className="space-y-6 flex-1">
            
            {/* Overview Stats Row */}
            {stats && (
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                <div className="p-4 rounded-2xl glass-panel border border-astro-border">
                  <span className="text-[10px] text-astro-creamMuted uppercase tracking-wider block">
                    {t('admin.stats.totalBookings')}
                  </span>
                  <p className="text-2xl font-serif font-black text-astro-gold mt-1">
                    {stats.totalBookings}
                  </p>
                </div>

                <div className="p-4 rounded-2xl glass-panel border border-astro-border">
                  <span className="text-[10px] text-astro-creamMuted uppercase tracking-wider block">
                    {t('admin.stats.confirmed')}
                  </span>
                  <p className="text-2xl font-serif font-black text-emerald-400 mt-1">
                    {stats.confirmedCount}
                  </p>
                </div>

                <div className="p-4 rounded-2xl glass-panel border border-astro-border">
                  <span className="text-[10px] text-astro-creamMuted uppercase tracking-wider block">
                    {t('admin.stats.pending')}
                  </span>
                  <p className="text-2xl font-serif font-black text-amber-400 mt-1">
                    {stats.pendingCount}
                  </p>
                </div>

                <div className="p-4 rounded-2xl glass-panel border border-astro-border">
                  <span className="text-[10px] text-astro-creamMuted uppercase tracking-wider block">
                    {t('admin.stats.revenue')}
                  </span>
                  <p className="text-2xl font-serif font-black text-astro-gold mt-1">
                    ₹{stats.totalRevenue.toLocaleString('en-IN')}
                  </p>
                </div>

                <div className="p-4 rounded-2xl glass-panel border border-astro-border col-span-2 sm:col-span-1">
                  <span className="text-[10px] text-astro-creamMuted uppercase tracking-wider block">
                    {t('admin.stats.today')}
                  </span>
                  <p className="text-2xl font-serif font-black text-astro-goldLight mt-1">
                    {stats.todayCount}
                  </p>
                </div>
              </div>
            )}

            {/* Dashboard Tabs */}
            <div className="flex flex-wrap items-center gap-2 border-b border-astro-border pb-3">
              {[
                { id: 'bookings', label: t('admin.tabs.bookings'), icon: Users },
                { id: 'slots', label: t('admin.tabs.slots'), icon: Clock },
                { id: 'dates', label: t('admin.tabs.blockedDates'), icon: Calendar },
                { id: 'pricing', label: t('admin.tabs.pricing'), icon: DollarSign },
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                      activeTab === tab.id
                        ? 'bg-astro-gold text-astro-darkest shadow-gold-glow'
                        : 'bg-astro-card text-astro-cream/80 hover:text-astro-gold border border-astro-border'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* TAB 1: BOOKINGS LIST & CUSTOMER BIRTH DETAILS */}
            {activeTab === 'bookings' && (
              <div className="space-y-4">
                
                {/* Search & Filter Bar */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                  <div className="relative w-full sm:w-72">
                    <input
                      type="text"
                      placeholder="Search name, phone, or Ref ID..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full bg-astro-darkest border border-astro-border focus:border-astro-gold rounded-xl pl-9 pr-4 py-2 text-xs text-astro-cream outline-none"
                    />
                    <Search className="w-3.5 h-3.5 text-astro-creamMuted absolute left-3 top-1/2 -translate-y-1/2" />
                  </div>

                  <div className="flex items-center gap-2 w-full sm:w-auto">
                    <span className="text-xs text-astro-creamMuted">Filter:</span>
                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="bg-astro-darkest border border-astro-border rounded-xl px-3 py-1.5 text-xs text-astro-cream outline-none cursor-pointer"
                    >
                      <option value="ALL">All Bookings</option>
                      <option value="CONFIRMED">Confirmed / Paid Only</option>
                      <option value="UNDER_VERIFICATION">Under Verification (UPI UTR)</option>
                      <option value="PENDING">Pending Only</option>
                      <option value="SCHEDULED">Scheduled</option>
                      <option value="COMPLETED">Completed</option>
                    </select>

                    <button
                      onClick={fetchAllData}
                      className="p-2 rounded-xl bg-astro-card border border-astro-border text-astro-gold hover:bg-astro-cardHover"
                      title="Refresh"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Bookings Table */}
                <div className="overflow-x-auto rounded-2xl border border-astro-border">
                  <table className="w-full text-left text-xs text-astro-cream">
                    <thead className="bg-astro-darkest text-astro-gold uppercase font-mono tracking-wider border-b border-astro-border">
                      <tr>
                        <th className="p-3.5">{t('admin.table.reference')}</th>
                        <th className="p-3.5">{t('admin.table.customer')}</th>
                        <th className="p-3.5">{t('admin.table.consultation')}</th>
                        <th className="p-3.5">{t('admin.table.birthDetails')}</th>
                        <th className="p-3.5">{t('admin.table.amount')}</th>
                        <th className="p-3.5">{t('admin.table.status')}</th>
                        <th className="p-3.5 text-right">{t('admin.table.actions')}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-astro-border/50 bg-astro-card/40">
                      {bookings.length === 0 ? (
                        <tr>
                          <td colSpan="7" className="p-8 text-center text-astro-creamMuted">
                            {t('admin.table.noBookings')}
                          </td>
                        </tr>
                      ) : (
                        bookings.map((b) => (
                          <tr key={b.id} className="hover:bg-astro-card/80 transition-colors">
                            <td className="p-3.5 font-mono font-bold text-astro-gold whitespace-nowrap">
                              {b.bookingReference}
                            </td>
                            <td className="p-3.5">
                              <p className="font-bold text-astro-cream">{b.fullName}</p>
                              <p className="text-[11px] text-astro-creamMuted">{b.mobile}</p>
                            </td>
                            <td className="p-3.5">
                              <p className="font-semibold text-astro-cream">{b.consultationDate}</p>
                              <p className="text-[11px] text-astro-gold">{b.slotTime}</p>
                            </td>
                            <td className="p-3.5">
                              <p className="text-astro-cream/90">{b.dob} • {b.tob}</p>
                              <p className="text-[11px] text-astro-creamMuted">{b.pob} ({b.preferredLanguage.toUpperCase()})</p>
                            </td>
                            <td className="p-3.5">
                              <span className="font-bold text-astro-gold">₹{b.amountPaid}</span>
                              {b.discount > 0 && (
                                <span className="text-[10px] text-emerald-400 block">-₹{b.discount} Offer</span>
                              )}
                            </td>
                            <td className="p-3.5">
                              <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                b.paymentStatus === 'CONFIRMED'
                                  ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/30'
                                  : 'bg-amber-950 text-amber-300 border border-amber-500/30'
                              }`}>
                                {b.paymentStatus}
                              </span>
                              <span className="text-[10px] text-astro-creamMuted block mt-0.5">
                                {b.status}
                              </span>
                            </td>
                            <td className="p-3.5 text-right whitespace-nowrap">
                              <button
                                onClick={() => handleOpenBookingDetails(b)}
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-astro-card hover:bg-astro-cardHover border border-astro-gold/30 text-astro-gold text-xs font-semibold transition-colors"
                              >
                                <Eye className="w-3.5 h-3.5" />
                                <span>Details</span>
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>

              </div>
            )}

            {/* TAB 2: 2-HOUR SLOTS MANAGER */}
            {activeTab === 'slots' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* Add new slot form */}
                <div className="lg:col-span-5 rounded-2xl glass-panel p-6 space-y-4">
                  <h3 className="font-serif font-bold text-base text-astro-gold">
                    {t('admin.slotsManager.addSlotTitle')}
                  </h3>
                  <form onSubmit={handleAddSlot} className="space-y-3">
                    <div>
                      <label className="block text-xs text-astro-creamMuted mb-1">
                        Time Slot Range (2-Hour Window)
                      </label>
                      <input
                        type="text"
                        required
                        placeholder={t('admin.slotsManager.timeRangePlaceholder')}
                        value={newSlotTime}
                        onChange={(e) => setNewSlotTime(e.target.value)}
                        className="w-full bg-astro-darkest border border-astro-border rounded-xl px-4 py-2.5 text-xs text-astro-cream outline-none focus:border-astro-gold"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-astro-creamMuted mb-1">
                        Session Label (Optional)
                      </label>
                      <input
                        type="text"
                        placeholder={t('admin.slotsManager.labelPlaceholder')}
                        value={newSlotLabel}
                        onChange={(e) => setNewSlotLabel(e.target.value)}
                        className="w-full bg-astro-darkest border border-astro-border rounded-xl px-4 py-2.5 text-xs text-astro-cream outline-none focus:border-astro-gold"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-2.5 rounded-xl bg-astro-gold text-astro-darkest font-bold text-xs uppercase tracking-wider shadow-sm hover:brightness-110 flex items-center justify-center gap-2"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>{t('admin.slotsManager.addBtn')}</span>
                    </button>
                  </form>
                </div>

                {/* Existing Slots List */}
                <div className="lg:col-span-7 space-y-3">
                  <h3 className="font-serif font-bold text-base text-astro-cream">
                    {t('admin.slotsManager.existingSlotsTitle')}
                  </h3>

                  <div className="space-y-2.5">
                    {slots.map((slot) => (
                      <div
                        key={slot.id}
                        className="p-4 rounded-xl glass-panel border border-astro-border flex items-center justify-between gap-4"
                      >
                        <div>
                          <p className="font-serif font-bold text-sm text-astro-gold">{slot.time}</p>
                          <p className="text-xs text-astro-creamMuted">{slot.label}</p>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleToggleSlot(slot.id, slot.active)}
                            className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 ${
                              slot.active
                                ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40'
                                : 'bg-red-950 text-red-300 border border-red-500/40'
                            }`}
                          >
                            {slot.active ? (
                              <CheckCircle className="w-3 h-3" />
                            ) : (
                              <XCircle className="w-3 h-3" />
                            )}
                            <span>{slot.active ? t('admin.slotsManager.toggleActive') : t('admin.slotsManager.toggleInactive')}</span>
                          </button>

                          <button
                            onClick={() => handleDeleteSlot(slot.id)}
                            className="p-1.5 rounded-lg text-red-400 hover:bg-red-950/50 transition-colors"
                            title="Delete Slot"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* TAB 3: BLOCKED DATES */}
            {activeTab === 'dates' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* Add Block Date form */}
                <div className="lg:col-span-5 rounded-2xl glass-panel p-6 space-y-4">
                  <h3 className="font-serif font-bold text-base text-astro-gold">
                    {t('admin.dateBlocker.title')}
                  </h3>
                  <form onSubmit={handleAddBlockedDate} className="space-y-3">
                    <div>
                      <label className="block text-xs text-astro-creamMuted mb-1">
                        Select Date to Block (YYYY-MM-DD)
                      </label>
                      <input
                        type="date"
                        required
                        value={blockDate}
                        onChange={(e) => setBlockDate(e.target.value)}
                        className="w-full bg-astro-darkest border border-astro-border rounded-xl px-4 py-2.5 text-xs text-astro-cream outline-none focus:border-astro-gold cursor-pointer"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-astro-creamMuted mb-1">
                        Reason / Occasion
                      </label>
                      <input
                        type="text"
                        placeholder={t('admin.dateBlocker.reasonPlaceholder')}
                        value={blockReason}
                        onChange={(e) => setBlockReason(e.target.value)}
                        className="w-full bg-astro-darkest border border-astro-border rounded-xl px-4 py-2.5 text-xs text-astro-cream outline-none focus:border-astro-gold"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-2.5 rounded-xl bg-astro-gold text-astro-darkest font-bold text-xs uppercase tracking-wider shadow-sm hover:brightness-110 flex items-center justify-center gap-2"
                    >
                      <Lock className="w-3.5 h-3.5" />
                      <span>{t('admin.dateBlocker.blockBtn')}</span>
                    </button>
                  </form>
                </div>

                {/* Blocked Dates List */}
                <div className="lg:col-span-7 space-y-3">
                  <h3 className="font-serif font-bold text-base text-astro-cream">
                    {t('admin.dateBlocker.blockedListTitle')}
                  </h3>

                  {blockedDates.length === 0 ? (
                    <div className="p-8 text-center rounded-2xl glass-panel text-astro-creamMuted text-xs">
                      No dates are currently blocked. All calendar dates are open for booking.
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      {blockedDates.map((b) => (
                        <div
                          key={b.date}
                          className="p-4 rounded-xl glass-panel border border-astro-border flex items-center justify-between"
                        >
                          <div>
                            <span className="font-serif font-bold text-sm text-astro-gold block">
                              {b.date}
                            </span>
                            <span className="text-xs text-astro-creamMuted">{b.reason}</span>
                          </div>

                          <button
                            onClick={() => handleRemoveBlockedDate(b.date)}
                            className="px-3 py-1 rounded-full text-xs font-semibold text-red-300 bg-red-950/60 border border-red-500/30 hover:bg-red-900/60 transition-colors"
                          >
                            Unblock
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

              </div>
            )}

            {/* TAB 4: PRICING & OFFER SETTINGS */}
            {activeTab === 'pricing' && (
              <div className="max-w-2xl mx-auto rounded-2xl glass-panel-gold p-8 border border-astro-gold/40 space-y-6">
                
                <div>
                  <h3 className="font-serif font-black text-xl text-astro-cream">
                    Consultation Pricing & Opening Offer Controls
                  </h3>
                  <p className="text-xs text-astro-creamMuted mt-1">
                    Updates apply instantly across the booking form and promotional cards.
                  </p>
                </div>

                {settingsSuccess && (
                  <div className="p-3.5 rounded-xl bg-emerald-950/80 border border-emerald-500/50 text-emerald-200 text-xs flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-400" />
                    <span>Pricing and promotional settings updated successfully!</span>
                  </div>
                )}

                <form onSubmit={handleSavePricing} className="space-y-5">
                  {/* Opening Offer Toggle */}
                  <div className="p-4 rounded-xl bg-astro-darkest/80 border border-astro-border flex items-center justify-between">
                    <div>
                      <span className="font-serif font-bold text-sm text-astro-cream block">
                        {t('admin.settings.openingOfferToggle')}
                      </span>
                      <span className="text-xs text-astro-creamMuted">
                        Enable special introductory discount (₹200 OFF)
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setPricingForm({ ...pricingForm, openingOfferActive: !pricingForm.openingOfferActive })}
                      className="text-astro-gold"
                    >
                      {pricingForm.openingOfferActive ? (
                        <ToggleRight className="w-8 h-8 text-emerald-400" />
                      ) : (
                        <ToggleLeft className="w-8 h-8 text-astro-creamMuted" />
                      )}
                    </button>
                  </div>

                  {/* Regular Price */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-astro-gold mb-1">
                      {t('admin.settings.regularPriceLabel')}
                    </label>
                    <input
                      type="number"
                      required
                      value={pricingForm.regularPrice}
                      onChange={(e) => setPricingForm({ ...pricingForm, regularPrice: e.target.value })}
                      className="w-full bg-astro-darkest border border-astro-border focus:border-astro-gold rounded-xl px-4 py-2.5 text-sm text-astro-cream outline-none"
                    />
                  </div>

                  {/* Offer Price */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-astro-gold mb-1">
                      {t('admin.settings.offerPriceLabel')}
                    </label>
                    <input
                      type="number"
                      required
                      value={pricingForm.offerPrice}
                      onChange={(e) => setPricingForm({ ...pricingForm, offerPrice: e.target.value })}
                      className="w-full bg-astro-darkest border border-astro-border focus:border-astro-gold rounded-xl px-4 py-2.5 text-sm text-astro-cream outline-none"
                    />
                  </div>

                  <div className="p-3.5 rounded-xl bg-astro-card border border-astro-border text-xs text-astro-creamMuted">
                    Current customer payable amount: <span className="font-bold text-astro-gold">₹{pricingForm.openingOfferActive ? pricingForm.offerPrice : pricingForm.regularPrice}</span> per 2-hour Jathagam consultation.
                  </div>

                  <button
                    type="submit"
                    disabled={savingSettings}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-astro-gold to-astro-goldLight text-astro-darkest font-serif font-bold text-xs uppercase tracking-wider shadow-gold-glow hover:brightness-110 active:scale-98 transition-all flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>{savingSettings ? "Saving..." : t('admin.settings.saveSettingsBtn')}</span>
                  </button>
                </form>

              </div>
            )}

          </div>
        )}

        {/* Customer Birth Details Modal View */}
        {selectedBooking && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-astro-darkest/90 backdrop-blur-md">
            <div className="relative w-full max-w-lg rounded-2xl glass-panel-gold border-2 border-astro-gold p-6 space-y-4">
              
              <div className="flex justify-between items-start border-b border-astro-border pb-3">
                <div>
                  <h3 className="font-serif font-bold text-lg text-astro-gold">
                    Customer Birth Details & Jathagam Info
                  </h3>
                  <p className="text-xs font-mono text-astro-creamMuted">
                    Ref: {selectedBooking.bookingReference}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedBooking(null)}
                  className="p-1 rounded-full text-astro-creamMuted hover:text-astro-gold"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Birth Details Grid */}
              <div className="p-4 rounded-xl bg-astro-darkest/90 border border-astro-border space-y-2.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-astro-creamMuted">Customer Name:</span>
                  <span className="font-bold text-astro-cream">{selectedBooking.fullName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-astro-creamMuted">Mobile / WhatsApp:</span>
                  <span className="font-semibold text-astro-gold">{selectedBooking.mobile}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-astro-creamMuted">Date of Birth:</span>
                  <span className="font-semibold text-astro-cream">{selectedBooking.dob}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-astro-creamMuted">Time of Birth:</span>
                  <span className="font-semibold text-astro-cream">{selectedBooking.tob}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-astro-creamMuted">Place of Birth:</span>
                  <span className="font-semibold text-astro-cream">{selectedBooking.pob}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-astro-creamMuted">Gender:</span>
                  <span className="text-astro-cream">{selectedBooking.gender || 'Unspecified'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-astro-creamMuted">Preferred Language:</span>
                  <span className="font-bold text-astro-gold uppercase">{selectedBooking.preferredLanguage}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-astro-creamMuted">Appointment Window:</span>
                  <span className="font-bold text-astro-gold">
                    {selectedBooking.consultationDate} • {selectedBooking.slotTime}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-astro-creamMuted">Payment Info:</span>
                  <span className="font-semibold text-astro-cream">
                    ₹{selectedBooking.amountPaid} ({selectedBooking.paymentMethod || 'N/A'})
                    {selectedBooking.utrNumber ? ` • UTR: ${selectedBooking.utrNumber}` : ''}
                  </span>
                </div>

                {selectedBooking.additionalQuestions && (
                  <div className="pt-2 border-t border-astro-border">
                    <span className="text-astro-creamMuted block font-semibold mb-1">Customer Questions:</span>
                    <p className="italic text-astro-cream/90 bg-astro-card p-2 rounded-lg border border-astro-border/50">
                      "{selectedBooking.additionalQuestions}"
                    </p>
                  </div>
                )}
              </div>

              {/* Manage Status & Meeting Link */}
              <div className="space-y-3 pt-2">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-astro-creamMuted mb-1">
                      Booking Status
                    </label>
                    <select
                      value={editStatus}
                      onChange={(e) => setEditStatus(e.target.value)}
                      className="w-full bg-astro-darkest border border-astro-border rounded-xl px-3 py-2 text-xs text-astro-cream outline-none"
                    >
                      <option value="SCHEDULED">SCHEDULED</option>
                      <option value="COMPLETED">COMPLETED</option>
                      <option value="CANCELLED">CANCELLED</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs text-astro-creamMuted mb-1">
                      Payment Status
                    </label>
                    <select
                      value={editPaymentStatus}
                      onChange={(e) => setEditPaymentStatus(e.target.value)}
                      className="w-full bg-astro-darkest border border-astro-border rounded-xl px-3 py-2 text-xs text-astro-cream outline-none"
                    >
                      <option value="PENDING">PENDING</option>
                      <option value="UNDER_VERIFICATION">UNDER_VERIFICATION</option>
                      <option value="CONFIRMED">CONFIRMED</option>
                      <option value="FAILED">FAILED</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-astro-creamMuted mb-1">
                    Google Meet / Video Session Link
                  </label>
                  <input
                    type="url"
                    value={editMeetLink}
                    onChange={(e) => setEditMeetLink(e.target.value)}
                    placeholder="https://meet.google.com/..."
                    className="w-full bg-astro-darkest border border-astro-border rounded-xl px-3 py-2 text-xs text-astro-cream outline-none focus:border-astro-gold"
                  />
                </div>

                <div>
                  <label className="block text-xs text-astro-creamMuted mb-1">
                    Consultation Notes / Guruji Remedies Log
                  </label>
                  <textarea
                    rows="2"
                    value={editNotes}
                    onChange={(e) => setEditNotes(e.target.value)}
                    placeholder="Notes on Lagna, Dasa periods, advised pariharams..."
                    className="w-full bg-astro-darkest border border-astro-border rounded-xl px-3 py-2 text-xs text-astro-cream outline-none resize-none"
                  />
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    onClick={handleSaveBooking}
                    disabled={savingBooking}
                    className="flex-1 py-2.5 rounded-xl bg-astro-gold text-astro-darkest font-bold text-xs uppercase tracking-wider shadow-sm hover:brightness-110"
                  >
                    {savingBooking ? "Saving..." : "Update Consultation"}
                  </button>
                  <button
                    onClick={() => setSelectedBooking(null)}
                    className="px-4 py-2.5 rounded-xl bg-astro-card text-astro-cream text-xs"
                  >
                    Close
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
};
