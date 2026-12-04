const express = require('express');
const router = express.Router();
const db = require('../db');

// POST /api/bookings - Create new consultation booking
router.post('/', (req, res) => {
  try {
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
    } = req.body;

    // Field validations
    if (!fullName || typeof fullName !== 'string' || fullName.trim().length < 2) {
      return res.status(400).json({ success: false, message: "Please provide a valid full name." });
    }

    if (!mobile || !/^\+?[0-9\s\-]{8,15}$/.test(mobile.trim())) {
      return res.status(400).json({ success: false, message: "Please enter a valid mobile number for WhatsApp & consultation confirmation." });
    }

    if (!dob) {
      return res.status(400).json({ success: false, message: "Date of Birth is required for accurate Jathagam calculation." });
    }

    if (!tob) {
      return res.status(400).json({ success: false, message: "Time of Birth is required for accurate Lagna & Navamsha analysis." });
    }

    if (!pob || pob.trim().length < 2) {
      return res.status(400).json({ success: false, message: "Place of Birth is required for latitude & longitude planetary calculations." });
    }

    if (!consultationDate) {
      return res.status(400).json({ success: false, message: "Please select an appointment consultation date." });
    }

    if (!slotTime) {
      return res.status(400).json({ success: false, message: "Please select an available 2-hour consultation slot." });
    }

    // Attempt to book with server-side conflict check
    try {
      const newBooking = db.createBooking({
        fullName,
        mobile,
        email,
        preferredLanguage: preferredLanguage || 'en',
        dob,
        tob,
        pob,
        gender,
        consultationDate,
        slotTime,
        additionalQuestions
      });

      res.status(201).json({
        success: true,
        message: "Slot reserved. Please complete payment to confirm your booking.",
        booking: newBooking
      });
    } catch (bookingErr) {
      return res.status(409).json({
        success: false,
        message: bookingErr.message
      });
    }
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/bookings/:reference - Lookup booking details for confirmation & receipt
router.get('/:reference', (req, res) => {
  try {
    const { reference } = req.params;
    const booking = db.getBookingByReference(reference);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "No consultation booking found with this reference ID."
      });
    }

    res.json({
      success: true,
      booking
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
