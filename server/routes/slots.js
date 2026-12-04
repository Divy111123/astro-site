const express = require('express');
const router = express.Router();
const db = require('../db');

// GET /api/slots - list active slots and settings
router.get('/', (req, res) => {
  try {
    const slots = db.getSlots();
    const settings = db.getSettings();
    const blockedDates = db.getBlockedDates();
    res.json({
      success: true,
      slots,
      settings,
      blockedDates
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/slots/availability?date=YYYY-MM-DD
// Returns each 2-hour slot with status: available, booked, or date blocked
router.get('/availability', (req, res) => {
  try {
    const { date } = req.query;
    if (!date) {
      return res.status(400).json({ success: false, message: "Date query parameter is required (YYYY-MM-DD)." });
    }

    // Validate date format YYYY-MM-DD
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return res.status(400).json({ success: false, message: "Invalid date format. Expected YYYY-MM-DD." });
    }

    const availability = db.getSlotsAvailabilityForDate(date);
    res.json({
      success: true,
      ...availability
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
