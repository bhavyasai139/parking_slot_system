// // routes/paymentRoutes.js
// const express = require("express");
// const router = express.Router();
// const Booking = require("../models/Booking");
// const { protect } = require("../middleware/authMiddleware");

// // POST /api/payments/initiate
// // This is a simulated payment endpoint.
// router.post("/initiate", protect, async (req, res) => {
//   try {
//     const { bookingId } = req.body;
//     const booking = await Booking.findById(bookingId);
//     if (!booking) {
//       return res.status(404).json({ message: "Booking not found" });
//     }

//     // In real app, integrate with Stripe/Razorpay etc.
//     // Here we simply mark as paid.
//     booking.paymentStatus = "paid";
//     booking.status = "confirmed";
//     await booking.save();

//     res.json({
//       message: "Payment simulated successfully",
//       booking
//     });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// });

// module.exports = router;
// routes/paymentRoutes.js
const express = require("express");
const router = express.Router();
const Booking = require("../models/Booking");
const ParkingSlot = require("../models/ParkingSlot");
const { protect } = require("../middleware/authMiddleware");

// POST /api/payments/pay  -> simulate payment & confirm booking
router.post("/pay", protect, async (req, res) => {
  try {
    const { bookingId } = req.body;
    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    // Only booking owner can pay
    if (booking.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not allowed to pay for this booking" });
    }

    if (booking.paymentStatus === "paid") {
      return res.status(400).json({ message: "Booking is already paid" });
    }

    // In a real app you'd integrate Razorpay/Stripe here.
    // For now, we simulate payment success with the stored totalAmount.
    booking.paidAmount = booking.totalAmount;
    booking.paymentStatus = "paid";
    booking.status = "confirmed";
    booking.refundAmount = 0;
    await booking.save();

    // lock the slot
    const slot = await ParkingSlot.findById(booking.slot);
    if (slot) {
      slot.isAvailable = false;
      slot.currentBooking = booking._id;
      await slot.save();

      const io = req.app.get("io");
      io.emit("slotUpdated", {
        slotId: slot._id.toString(),
        isAvailable: slot.isAvailable,
      });
    }

    res.json({
      message: "Payment simulated successfully. Booking confirmed.",
      booking,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
