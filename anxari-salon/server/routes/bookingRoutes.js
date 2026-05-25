const express = require("express");
const router = express.Router();
const Booking = require("../models/Booking");
const verifyAdmin = require("../middleware/authMiddleware");

// GET all bookings
router.get("/", async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: "Server error: " + err.message });
  }
});

// GET single booking by ID
router.get("/:id", async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }
    res.json(booking);
  } catch (err) {
    res.status(500).json({ message: "Server error: " + err.message });
  }
});

// POST create new booking
router.post("/", async (req, res) => {
  const { name, phone, service, date, time, message } = req.body;

  // Basic validation
  if (!name || !phone || !service || !date || !time) {
    return res.status(400).json({ message: "Please fill all required fields." });
  }

  try {
    const newBooking = new Booking({
      name,
      phone,
      service,
      date,
      time,
      message: message || "",
    });

    const savedBooking = await newBooking.save();
    res.status(201).json(savedBooking);
  } catch (err) {
    res.status(500).json({ message: "Server error: " + err.message });
  }
});

// PUT update booking (edit or change status)
router.put("/:id", async (req, res) => {
  try {
    const updatedBooking = await Booking.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedBooking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.json(updatedBooking);
  } catch (err) {
    res.status(500).json({ message: "Server error: " + err.message });
  }
});

// DELETE a booking
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Booking.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: "Booking not found" });
    }
    res.json({ message: "Booking deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error: " + err.message });
  }
});


// =======================================
// GET ALL BOOKINGS (ADMIN ONLY)
// =======================================


router.get(
  "/all-bookings",
  verifyAdmin,
  async (req, res) => {

    try {

      const bookings = await Booking.find();

      res.status(200).json({
        success: true,
        bookings,
      });

    } catch (error) {

      res.status(500).json({
        success: false,
        message: "Server Error",
      });
    }
  }
);


module.exports = router;
