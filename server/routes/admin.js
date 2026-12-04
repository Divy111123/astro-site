const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const db = require('../db');

const JWT_SECRET = process.env.JWT_SECRET || 'astro_ramar_super_secret_jwt_key_2026_vedic_divine';

// Admin authentication middleware
function authenticateAdmin(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ success: false, message: "Authorization token required." });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.admin = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: "Invalid or expired session. Please log in again." });
  }
}

// POST /api/admin/login
router.post('/login', (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ success: false, message: "Username and password are required." });
    }

    const admin = db.getAdminByUsername(username);
    if (!admin) {
      return res.status(401).json({ success: false, message: "Invalid administrator credentials." });
    }

    const isMatch = bcrypt.compareSync(password, admin.passwordHash);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Invalid administrator credentials." });
    }

    const token = jwt.sign(
      { id: admin.id, username: admin.username, name: admin.name, role: admin.role },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({
      success: true,
      message: "Login successful.",
      token,
      admin: {
        id: admin.id,
        username: admin.username,
        name: admin.name,
        role: admin.role
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/admin/overview - Overview stats for dashboard
router.get('/overview', authenticateAdmin, (req, res) => {
  try {
    const stats = db.getOverviewStats();
    res.json({ success: true, stats });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/admin/bookings - List all bookings with customer birth details
router.get('/bookings', authenticateAdmin, (req, res) => {
  try {
    const { status, date, search } = req.query;
    const bookings = db.getAllBookings({ status, date, search });
    res.json({ success: true, count: bookings.length, bookings });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PUT /api/admin/bookings/:id - Update booking status / payment status / meeting link / notes
router.put('/bookings/:id', authenticateAdmin, (req, res) => {
  try {
    const { id } = req.params;
    const { status, paymentStatus, meetingLink, consultationNotes, amountPaid } = req.body;
    const updated = db.updateBookingStatus(id, { status, paymentStatus, meetingLink, consultationNotes, amountPaid });

    if (!updated) {
      return res.status(404).json({ success: false, message: "Booking not found." });
    }

    res.json({
      success: true,
      message: "Booking updated successfully.",
      booking: updated
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/admin/slots - Get appointment slots
router.get('/slots', authenticateAdmin, (req, res) => {
  try {
    const slots = db.getSlots();
    res.json({ success: true, slots });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/admin/slots - Add appointment slot
router.post('/slots', authenticateAdmin, (req, res) => {
  try {
    const { time, label } = req.body;
    if (!time) {
      return res.status(400).json({ success: false, message: "Time range is required (e.g., 10:00 AM - 12:00 PM)." });
    }
    const newSlot = db.addSlot({ time, label });
    res.status(201).json({ success: true, slot: newSlot });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PUT /api/admin/slots/:id/toggle - Toggle active/inactive
router.put('/slots/:id/toggle', authenticateAdmin, (req, res) => {
  try {
    const { id } = req.params;
    const { active } = req.body;
    const slot = db.toggleSlot(id, active);
    if (!slot) {
      return res.status(404).json({ success: false, message: "Slot not found." });
    }
    res.json({ success: true, slot });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// DELETE /api/admin/slots/:id - Delete appointment slot
router.delete('/slots/:id', authenticateAdmin, (req, res) => {
  try {
    const { id } = req.params;
    db.deleteSlot(id);
    res.json({ success: true, message: "Slot removed." });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/admin/blocked-dates - Get blocked dates
router.get('/blocked-dates', authenticateAdmin, (req, res) => {
  try {
    const blockedDates = db.getBlockedDates();
    res.json({ success: true, blockedDates });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/admin/blocked-dates - Block a date
router.post('/blocked-dates', authenticateAdmin, (req, res) => {
  try {
    const { date, reason } = req.body;
    if (!date) {
      return res.status(400).json({ success: false, message: "Date is required (YYYY-MM-DD)." });
    }
    const list = db.addBlockedDate({ date, reason });
    res.status(201).json({ success: true, blockedDates: list });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// DELETE /api/admin/blocked-dates/:date - Unblock a date
router.delete('/blocked-dates/:date', authenticateAdmin, (req, res) => {
  try {
    const { date } = req.params;
    db.removeBlockedDate(date);
    res.json({ success: true, message: "Date unblocked." });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/admin/settings - Get settings
router.get('/settings', authenticateAdmin, (req, res) => {
  try {
    const settings = db.getSettings();
    res.json({ success: true, settings });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/admin/settings - Update consultation pricing & opening offer toggle
router.post('/settings', authenticateAdmin, (req, res) => {
  try {
    const {
      openingOfferActive,
      regularPrice,
      offerPrice,
      whatsappNumber,
      displayPhone,
      supportEmail
    } = req.body;

    const payload = {};
    if (openingOfferActive !== undefined) payload.openingOfferActive = Boolean(openingOfferActive);
    if (regularPrice !== undefined) payload.regularPrice = Number(regularPrice);
    if (offerPrice !== undefined) payload.offerPrice = Number(offerPrice);
    if (whatsappNumber !== undefined) payload.whatsappNumber = whatsappNumber;
    if (displayPhone !== undefined) payload.displayPhone = displayPhone;
    if (supportEmail !== undefined) payload.supportEmail = supportEmail;

    const updated = db.updateSettings(payload);
    res.json({
      success: true,
      message: "Settings updated successfully.",
      settings: updated
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
