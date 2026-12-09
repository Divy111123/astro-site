const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const bcrypt = require('bcryptjs');

const DATA_DIR = path.join(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'astro_database.json');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Default initial state
const DEFAULT_STATE = {
  settings: {
    openingOfferActive: true,
    regularPrice: 499,
    offerPrice: 299,
    discountAmount: 200,
    consultationDurationHours: 2,
    serviceTitle: "One Jathagam Consultation",
    serviceTitleTamil: "ஒரு ஜாதக ஆலோசனை",
    astrologerName: "Astro Ramar",
    astrologerExperience: "7+ Years Dedicated Experience",
    happyClients: "300+ Happy Customers",
    upiId: "divyaramar5@okaxis",
    upiName: "Divya ramar (Astro Ramar)",
    whatsappNumber: "+919750030074",
    displayPhone: "+91 9750030074",
    supportEmail: "consult@astrobyramar.com",
    address: "Thiruchengode, Tamil Nadu, India"
  },
  slots: [
    { id: "slot_1", time: "09:00 AM - 11:00 AM", label: "Morning Session 1", active: true },
    { id: "slot_2", time: "11:30 AM - 01:30 PM", label: "Morning Session 2", active: true },
    { id: "slot_3", time: "02:30 PM - 04:30 PM", label: "Afternoon Session", active: true },
    { id: "slot_4", time: "05:00 PM - 07:00 PM", label: "Evening Session 1", active: true },
    { id: "slot_5", time: "07:30 PM - 09:30 PM", label: "Evening Session 2", active: true }
  ],
  blockedDates: [],
  admins: [
    {
      id: "admin_1",
      username: "admin@astrobyramar.com",
      // Bcrypt hash for "RamarAstro@2026"
      passwordHash: bcrypt.hashSync("RamarAstro@2026", 10),
      name: "Astro Ramar (Admin)",
      role: "SUPER_ADMIN"
    }
  ],
  bookings: [
    {
      id: "demo_b1",
      bookingReference: "ABR-202611-1001",
      fullName: "Senthil Kumar",
      mobile: "9840123456",
      email: "senthil.k@gmail.com",
      preferredLanguage: "ta",
      dob: "1992-08-14",
      tob: "06:45 AM",
      pob: "Madurai",
      gender: "Male",
      consultationDate: "2026-11-30",
      slotTime: "09:00 AM - 11:00 AM",
      additionalQuestions: "Regarding business expansion & Sani Peyarchi transit remedies.",
      service: "One Jathagam Consultation (2 Hours)",
      originalPrice: 499,
      offerPrice: 299,
      amountPaid: 299,
      discount: 200,
      paymentStatus: "CONFIRMED",
      paymentMethod: "RAZORPAY_UPI",
      razorpayPaymentId: "pay_demo_9921_confirmed",
      razorpayOrderId: "order_demo_9921",
      status: "SCHEDULED",
      meetingLink: "https://meet.google.com/ast-rama-ved",
      consultationNotes: "Client requested detailed analysis of 10th house planetary conjunctions.",
      createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
      updatedAt: new Date(Date.now() - 3600000 * 5).toISOString()
    },
    {
      id: "demo_b2",
      bookingReference: "ABR-202611-1002",
      fullName: "Priyadarshini R",
      mobile: "9789012345",
      email: "priya.ramar@outlook.com",
      preferredLanguage: "en",
      dob: "1996-03-22",
      tob: "10:15 PM",
      pob: "Coimbatore",
      gender: "Female",
      consultationDate: "2026-11-30",
      slotTime: "11:30 AM - 01:30 PM",
      additionalQuestions: "Marriage compatibility (Thirumana Porutham) and Guru Peyarchi forecast.",
      service: "One Jathagam Consultation (2 Hours)",
      originalPrice: 499,
      offerPrice: 299,
      amountPaid: 299,
      discount: 200,
      paymentStatus: "CONFIRMED",
      paymentMethod: "RAZORPAY_CARD",
      razorpayPaymentId: "pay_demo_9922_confirmed",
      razorpayOrderId: "order_demo_9922",
      status: "SCHEDULED",
      meetingLink: "https://meet.google.com/ast-rama-ved",
      consultationNotes: "",
      createdAt: new Date(Date.now() - 3600000 * 3).toISOString(),
      updatedAt: new Date(Date.now() - 3600000 * 3).toISOString()
    }
  ]
};

// Memory cache & safe file synchronization
let cachedData = null;

function loadDatabase() {
  try {
    if (!fs.existsSync(DB_FILE)) {
      saveDatabase(DEFAULT_STATE);
      cachedData = JSON.parse(JSON.stringify(DEFAULT_STATE));
      return cachedData;
    }
    const raw = fs.readFileSync(DB_FILE, 'utf8');
    cachedData = JSON.parse(raw);
    return cachedData;
  } catch (err) {
    console.error("Error reading database file, using fallback:", err);
    if (!cachedData) cachedData = JSON.parse(JSON.stringify(DEFAULT_STATE));
    return cachedData;
  }
}

function saveDatabase(data) {
  try {
    const tempFile = `${DB_FILE}.${Date.now()}.tmp`;
    fs.writeFileSync(tempFile, JSON.stringify(data, null, 2), 'utf8');
    fs.renameSync(tempFile, DB_FILE);
    cachedData = data;
    return true;
  } catch (err) {
    console.error("Error writing to database file:", err);
    return false;
  }
}

// Database helper operations
const db = {
  getData() {
    if (!cachedData) {
      loadDatabase();
    }
    return cachedData;
  },

  getSettings() {
    const data = this.getData();
    return data.settings;
  },

  updateSettings(newSettings) {
    const data = this.getData();
    data.settings = { ...data.settings, ...newSettings };
    saveDatabase(data);
    return data.settings;
  },

  getSlots() {
    const data = this.getData();
    return data.slots || [];
  },

  addSlot({ time, label }) {
    const data = this.getData();
    const newSlot = {
      id: "slot_" + Date.now(),
      time: time.trim(),
      label: (label || "2-Hour Consultation").trim(),
      active: true
    };
    data.slots.push(newSlot);
    saveDatabase(data);
    return newSlot;
  },

  toggleSlot(id, active) {
    const data = this.getData();
    const slot = data.slots.find(s => s.id === id);
    if (!slot) return null;
    slot.active = active !== undefined ? active : !slot.active;
    saveDatabase(data);
    return slot;
  },

  deleteSlot(id) {
    const data = this.getData();
    data.slots = data.slots.filter(s => s.id !== id);
    saveDatabase(data);
    return true;
  },

  getBlockedDates() {
    const data = this.getData();
    return data.blockedDates || [];
  },

  addBlockedDate({ date, reason }) {
    const data = this.getData();
    if (!data.blockedDates.find(b => b.date === date)) {
      data.blockedDates.push({
        date,
        reason: reason || "Unavailable / Temple Rituals",
        createdAt: new Date().toISOString()
      });
      saveDatabase(data);
    }
    return data.blockedDates;
  },

  removeBlockedDate(date) {
    const data = this.getData();
    data.blockedDates = data.blockedDates.filter(b => b.date !== date);
    saveDatabase(data);
    return true;
  },

  // Slot conflict & availability check
  isSlotAvailable(date, slotTime, excludeBookingId = null) {
    const data = this.getData();

    // Check if date is blocked
    const isDateBlocked = data.blockedDates.some(b => b.date === date);
    if (isDateBlocked) return { available: false, reason: "DATE_BLOCKED" };

    // Check if slot exists and is active
    const activeSlot = data.slots.find(s => s.time === slotTime && s.active);
    if (!activeSlot) return { available: false, reason: "SLOT_INACTIVE" };

    // Check existing bookings for that date & slot
    const now = Date.now();
    const existing = data.bookings.find(b => {
      if (excludeBookingId && b.id === excludeBookingId) return false;
      if (b.consultationDate !== date || b.slotTime !== slotTime) return false;
      if (b.status === "CANCELLED") return false;

      // Confirmed or Under Verification bookings definitely take the slot
      if (b.paymentStatus === "CONFIRMED" || b.paymentStatus === "UNDER_VERIFICATION") return true;

      // Pending booking within 15 minutes holds the slot during checkout
      if (b.paymentStatus === "PENDING") {
        const createdAtTime = new Date(b.createdAt).getTime();
        const diffMinutes = (now - createdAtTime) / (1000 * 60);
        if (diffMinutes < 15) {
          return true;
        }
      }

      return false;
    });

    if (existing) {
      return { available: false, reason: "ALREADY_BOOKED", existingReference: existing.bookingReference };
    }

    return { available: true };
  },

  // Get all slots with status for a given date
  getSlotsAvailabilityForDate(date) {
    const data = this.getData();
    const isDateBlocked = data.blockedDates.find(b => b.date === date);

    if (isDateBlocked) {
      return {
        date,
        isBlocked: true,
        reason: isDateBlocked.reason,
        slots: []
      };
    }

    const slotsWithStatus = data.slots
      .filter(s => s.active)
      .map(slot => {
        const check = this.isSlotAvailable(date, slot.time);
        return {
          id: slot.id,
          time: slot.time,
          label: slot.label,
          available: check.available,
          reason: check.reason || null
        };
      });

    return {
      date,
      isBlocked: false,
      slots: slotsWithStatus
    };
  },

  createBooking(bookingPayload) {
    const data = this.getData();
    const {
      fullName,
      mobile,
      email,
      preferredLanguage,
      dob,
      tob,
      pob,
      gender,
      consultationDate,
      slotTime,
      additionalQuestions
    } = bookingPayload;

    // Strict validation
    if (!fullName || !mobile || !dob || !tob || !pob || !consultationDate || !slotTime) {
      throw new Error("Missing required fields for astrology booking.");
    }

    // Verify slot conflict
    const availability = this.isSlotAvailable(consultationDate, slotTime);
    if (!availability.available) {
      throw new Error(`The selected time slot (${slotTime}) is not available on ${consultationDate}. Please choose another slot.`);
    }

    const settings = data.settings;
    const priceToPay = settings.openingOfferActive ? settings.offerPrice : settings.regularPrice;
    const discount = settings.openingOfferActive ? (settings.regularPrice - settings.offerPrice) : 0;

    const bookingId = "bk_" + crypto.randomBytes(6).toString('hex');
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const dateFormatted = consultationDate.replace(/-/g, '').slice(0, 6);
    const bookingReference = `ABR-${dateFormatted}-${randomSuffix}`;

    const newBooking = {
      id: bookingId,
      bookingReference,
      fullName: fullName.trim(),
      mobile: mobile.trim(),
      email: (email || '').trim(),
      preferredLanguage: preferredLanguage || 'en',
      dob,
      tob,
      pob: pob.trim(),
      gender: gender || 'Unspecified',
      consultationDate,
      slotTime,
      additionalQuestions: (additionalQuestions || '').trim(),
      service: "One Jathagam Consultation (2 Hours)",
      originalPrice: settings.regularPrice,
      offerPrice: settings.offerPrice,
      amountPaid: priceToPay,
      discount,
      paymentStatus: "PENDING", // Stays pending until verified!
      paymentMethod: null,
      razorpayOrderId: null,
      razorpayPaymentId: null,
      razorpaySignature: null,
      status: "SCHEDULED",
      meetingLink: "https://meet.google.com/ast-rama-ved",
      consultationNotes: "",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    data.bookings.push(newBooking);
    saveDatabase(data);
    return newBooking;
  },

  getBookingByReference(reference) {
    const data = this.getData();
    return data.bookings.find(b => b.bookingReference === reference || b.id === reference);
  },

  updateBookingPayment(bookingIdOrRef, paymentDetails) {
    const data = this.getData();
    const booking = data.bookings.find(b => b.id === bookingIdOrRef || b.bookingReference === bookingIdOrRef);
    if (!booking) return null;

    booking.paymentStatus = paymentDetails.paymentStatus || "CONFIRMED";
    if (paymentDetails.paymentMethod) booking.paymentMethod = paymentDetails.paymentMethod;
    if (paymentDetails.razorpayOrderId) booking.razorpayOrderId = paymentDetails.razorpayOrderId;
    if (paymentDetails.razorpayPaymentId) booking.razorpayPaymentId = paymentDetails.razorpayPaymentId;
    if (paymentDetails.razorpaySignature) booking.razorpaySignature = paymentDetails.razorpaySignature;
    if (paymentDetails.utrNumber) booking.utrNumber = paymentDetails.utrNumber;
    if (paymentDetails.amountPaid !== undefined) booking.amountPaid = Number(paymentDetails.amountPaid);
    if (paymentDetails.paymentNotes) booking.paymentNotes = paymentDetails.paymentNotes;
    booking.updatedAt = new Date().toISOString();

    saveDatabase(data);
    return booking;
  },

  getAllBookings({ status, date, search } = {}) {
    const data = this.getData();
    let results = [...data.bookings];

    if (status && status !== 'ALL') {
      results = results.filter(b => b.paymentStatus === status || b.status === status);
    }

    if (date) {
      results = results.filter(b => b.consultationDate === date);
    }

    if (search) {
      const q = search.toLowerCase();
      results = results.filter(b => 
        b.fullName.toLowerCase().includes(q) ||
        b.bookingReference.toLowerCase().includes(q) ||
        b.mobile.includes(q) ||
        (b.email && b.email.toLowerCase().includes(q))
      );
    }

    // Sort newest first
    results.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    return results;
  },

  updateBookingStatus(id, { status, paymentStatus, meetingLink, consultationNotes, amountPaid }) {
    const data = this.getData();
    const booking = data.bookings.find(b => b.id === id);
    if (!booking) return null;

    if (status) booking.status = status;
    if (paymentStatus) booking.paymentStatus = paymentStatus;
    if (amountPaid !== undefined) booking.amountPaid = Number(amountPaid);
    if (meetingLink !== undefined) booking.meetingLink = meetingLink;
    if (consultationNotes !== undefined) booking.consultationNotes = consultationNotes;
    booking.updatedAt = new Date().toISOString();

    saveDatabase(data);
    return booking;
  },

  getOverviewStats() {
    const data = this.getData();
    const bookings = data.bookings || [];

    const totalBookings = bookings.length;
    const confirmedBookings = bookings.filter(b => b.paymentStatus === "CONFIRMED");
    const pendingBookings = bookings.filter(b => b.paymentStatus === "PENDING" || b.paymentStatus === "UNDER_VERIFICATION");
    const totalRevenue = confirmedBookings.reduce((sum, b) => sum + (b.amountPaid || 0), 0);

    const todayStr = new Date().toISOString().split('T')[0];
    const todayConsultations = confirmedBookings.filter(b => b.consultationDate === todayStr);

    return {
      totalBookings,
      confirmedCount: confirmedBookings.length,
      pendingCount: pendingBookings.length,
      totalRevenue,
      todayCount: todayConsultations.length,
      openingOfferActive: data.settings.openingOfferActive,
      offerPrice: data.settings.offerPrice,
      regularPrice: data.settings.regularPrice
    };
  },

  getAdminByUsername(username) {
    const data = this.getData();
    return data.admins.find(a => a.username.toLowerCase() === username.toLowerCase());
  }
};

// Initialize on boot
loadDatabase();

module.exports = db;
