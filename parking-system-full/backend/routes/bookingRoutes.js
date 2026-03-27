// // routes/bookingRoutes.js
// const express = require("express");
// const router = express.Router();
// const Booking = require("../models/Booking");
// const ParkingSlot = require("../models/ParkingSlot");
// const { protect } = require("../middleware/authMiddleware");

// // POST /api/bookings
// router.post("/", protect, async (req, res) => {
//   try {
//     const { slotId, startTime, endTime } = req.body;

//     if (!slotId || !startTime || !endTime) {
//       return res.status(400).json({ message: "All fields are required" });
//     }

//     const slot = await ParkingSlot.findById(slotId);
//     if (!slot) {
//       return res.status(404).json({ message: "Slot not found" });
//     }

//     const start = new Date(startTime);
//     const end = new Date(endTime);

//     if (end <= start) {
//       return res.status(400).json({ message: "endTime must be after startTime" });
//     }

//     // Check overlapping booking
//     const overlapping = await Booking.findOne({
//       slot: slotId,
//       status: { $ne: "cancelled" },
//       $or: [
//         {
//           startTime: { $lt: end },
//           endTime: { $gt: start }
//         }
//       ]
//     });

//     if (overlapping) {
//       return res.status(400).json({ message: "Slot already booked for this time" });
//     }

//     const booking = await Booking.create({
//       user: req.user._id,
//       slot: slotId,
//       startTime: start,
//       endTime: end,
//       status: "confirmed", // in real app, set to pending before payment
//       paymentStatus: "paid" // simulated as paid
//     });

//     slot.currentBooking = booking._id;
//     slot.isAvailable = false;
//     await slot.save();

//     // Emit real-time update through Socket.IO
//     const io = req.app.get("io");
//     io.emit("slotUpdated", { slotId: slot._id.toString(), isAvailable: slot.isAvailable });

//     res.status(201).json(booking);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// });

// // GET /api/bookings/my
// router.get("/my", protect, async (req, res) => {
//   try {
//     const bookings = await Booking.find({ user: req.user._id })
//       .populate("slot")
//       .sort({ startTime: -1 });
//     res.json(bookings);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// });

// module.exports = router;
// routes/bookingRoutes.js
// const express = require("express");
// const router = express.Router();
// const Booking = require("../models/Booking");
// const ParkingSlot = require("../models/ParkingSlot");
// const { protect } = require("../middleware/authMiddleware");

// helper to compute hours (ceiling)
// const computeHours = (start, end) => {
//   const diffMs = end - start;
//   if (diffMs <= 0) return 0;
//   return Math.ceil(diffMs / (1000 * 60 * 60));
// };

// POST /api/bookings  -> create booking (unpaid, pending)
// router.post("/", protect, async (req, res) => {
//   try {
//     const { slotId, startTime, endTime } = req.body;

//     if (!slotId || !startTime || !endTime) {
//       return res.status(400).json({ message: "All fields are required" });
//     }

//     const slot = await ParkingSlot.findById(slotId);
//     if (!slot) {
//       return res.status(404).json({ message: "Slot not found" });
//     }

//     const start = new Date(startTime);
//     const end = new Date(endTime);

//     if (end <= start) {
//       return res.status(400).json({ message: "endTime must be after startTime" });
//     }

//     // Check overlapping bookings (pending or confirmed)
//     const overlapping = await Booking.findOne({
//       slot: slotId,
//       status: { $ne: "cancelled" },
//       $or: [
//         {
//           startTime: { $lt: end },
//           endTime: { $gt: start },
//         },
//       ],
//     });

//     if (overlapping) {
//       return res.status(400).json({ message: "Slot already booked for this time" });
//     }

//     const pricePerHour = 50; // your business rule
//     const hours = computeHours(start, end);
//     if (hours === 0) {
//       return res.status(400).json({ message: "Booking duration must be at least 1 hour" });
//     }
//     const totalAmount = pricePerHour * hours;

//     const booking = await Booking.create({
//       user: req.user._id,
//       slot: slotId,
//       startTime: start,
//       endTime: end,
//       status: "pending",
//       paymentStatus: "unpaid",
//       pricePerHour,
//       totalAmount,
//       paidAmount: 0,
//       refundAmount: 0,
//     });

//     // Note: we DO NOT mark the slot as unavailable until payment is done.
//     // Payment route will confirm & lock the slot.

//     res.status(201).json(booking);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// });

// // GET /api/bookings/my  -> list my bookings
// router.get("/my", protect, async (req, res) => {
//   try {
//     const bookings = await Booking.find({ user: req.user._id })
//       .populate("slot")
//       .sort({ startTime: -1 });
//     res.json(bookings);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// });

// // PUT /api/bookings/:id/cancel  -> cancel booking + refund logic
// router.put("/:id/cancel", protect, async (req, res) => {
//   try {
//     const booking = await Booking.findById(req.params.id).populate("slot");
//     if (!booking) {
//       return res.status(404).json({ message: "Booking not found" });
//     }

//     // only owner can cancel (you can extend for admin later)
//     if (booking.user.toString() !== req.user._id.toString()) {
//       return res.status(403).json({ message: "Not allowed to cancel this booking" });
//     }

//     if (booking.status === "cancelled") {
//       return res.status(400).json({ message: "Booking already cancelled" });
//     }

//     const now = new Date();
//     const diffMs = booking.startTime - now;
//     const diffHours = diffMs / (1000 * 60 * 60);

//     // refund rules:
//     // > 2 hours before start: 100% refund
//     // 0–2 hours before start: 50% refund
//     // after start time: 0% refund
//     let refundRate = 0;
//     if (diffHours > 2) refundRate = 1;
//     else if (diffHours >= 0) refundRate = 0.5;
//     else refundRate = 0;

//     let refundAmount = 0;
//     if (booking.paymentStatus === "paid" && booking.paidAmount > 0) {
//       refundAmount = Math.round(booking.paidAmount * refundRate);
//       booking.refundAmount = refundAmount;

//       if (refundRate === 1) booking.paymentStatus = "refunded";
//       else if (refundRate === 0.5) booking.paymentStatus = "partial-refund";
//       // if 0%, keep as "paid"
//     }

//     booking.status = "cancelled";
//     await booking.save();

//     // free the slot
//     const slot = await ParkingSlot.findById(booking.slot._id);
//     if (slot) {
//       slot.isAvailable = true;
//       slot.currentBooking = null;
//       await slot.save();

//       const io = req.app.get("io");
//       io.emit("slotUpdated", {
//         slotId: slot._id.toString(),
//         isAvailable: slot.isAvailable,
//       });
//     }

//     res.json({
//       message: `Booking cancelled. Refund amount: ${refundAmount}`,
//       booking,
//     });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// });

// module.exports = router;


const express = require("express");
const router = express.Router();

const Booking = require("../models/Booking");
const ParkingSlot = require("../models/ParkingSlot");
const { protect, adminOnly } = require("../middleware/authMiddleware");

// helper to compute hours (ceiling)
const computeHours = (start, end) => {
  const diffMs = end - start;
  if (diffMs <= 0) return 0;
  return Math.ceil(diffMs / (1000 * 60 * 60));
};

/**
 * POST /api/bookings
 * Create a new booking (pending, unpaid)
 */
router.post("/", protect, async (req, res) => {
  try {
    const { slotId, startTime, endTime } = req.body;

    if (!slotId || !startTime || !endTime) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const slot = await ParkingSlot.findById(slotId);
    if (!slot) {
      return res.status(404).json({ message: "Slot not found" });
    }

    const start = new Date(startTime);
    const end = new Date(endTime);

    if (end <= start) {
      return res.status(400).json({ message: "endTime must be after startTime" });
    }

    // Check overlapping bookings (pending or confirmed)
    const overlapping = await Booking.findOne({
      slot: slotId,
      status: { $ne: "cancelled" },
      startTime: { $lt: end },
      endTime: { $gt: start },
    });

    if (overlapping) {
      return res
        .status(400)
        .json({ message: "Slot already booked for this time" });
    }

    const pricePerHour = 50;
    const hours = computeHours(start, end);
    if (hours === 0) {
      return res
        .status(400)
        .json({ message: "Booking duration must be at least 1 hour" });
    }

    const totalAmount = pricePerHour * hours;

    const booking = await Booking.create({
      user: req.user._id,
      slot: slotId,
      startTime: start,
      endTime: end,
      status: "pending",
      paymentStatus: "unpaid",
      pricePerHour,
      totalAmount,
      paidAmount: 0,
      refundAmount: 0,
    });

    res.status(201).json(booking);
  } catch (err) {
    console.error("POST /api/bookings error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

/**
 * GET /api/bookings/my
 * Get bookings of the logged-in user
 */
router.get("/my", protect, async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate("slot", "slotNumber")
      .sort({ startTime: -1 });
    res.json(bookings);
  } catch (err) {
    console.error("GET /api/bookings/my error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

/**
 * GET /api/bookings/all   (ADMIN)
 * Get ALL bookings in the system
 */
router.get("/all", protect, adminOnly, async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("user", "name email")
      .populate("slot", "slotNumber")
      .sort({ startTime: -1 });

    console.log("Admin fetched bookings count:", bookings.length);

    res.json(bookings);
  } catch (err) {
    console.error("GET /api/bookings/all error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

/**
 * PUT /api/bookings/:id/cancel
 * Normal cancellation with refund rules (user or admin)
 */
router.put("/:id/cancel", protect, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id).populate("slot");
    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    // Only owner or admin can cancel
    if (
      booking.user.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res
        .status(403)
        .json({ message: "Not allowed to cancel this booking" });
    }

    if (booking.status === "cancelled") {
      return res.status(400).json({ message: "Booking already cancelled" });
    }

    const now = new Date();
    const diffMs = booking.startTime - now;
    const diffHours = diffMs / (1000 * 60 * 60);

    // refund rules:
    // > 2h before start: 100%
    // 0–2h before start: 50%
    // after start: 0%
    let refundRate = 0;
    if (diffHours > 2) refundRate = 1;
    else if (diffHours >= 0) refundRate = 0.5;
    else refundRate = 0;

    let refundAmount = 0;
    if (booking.paymentStatus === "paid" && booking.paidAmount > 0) {
      refundAmount = Math.round(booking.paidAmount * refundRate);
      booking.refundAmount = refundAmount;

      if (refundRate === 1) booking.paymentStatus = "refunded";
      else if (refundRate === 0.5) booking.paymentStatus = "partial-refund";
    }

    booking.status = "cancelled";
    await booking.save();

    // free the slot
    const slot = await ParkingSlot.findById(booking.slot._id);
    if (slot) {
      slot.isAvailable = true;
      slot.currentBooking = null;
      await slot.save();

      const io = req.app.get("io");
      if (io) {
        io.emit("slotUpdated", {
          slotId: slot._id.toString(),
          isAvailable: slot.isAvailable,
        });
      }
    }

    res.json({
      message: `Booking cancelled. Refund amount: ${refundAmount}`,
      booking,
    });
  } catch (err) {
    console.error("PUT /api/bookings/:id/cancel error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

/**
 * PUT /api/bookings/:id/admin-no-show  (ADMIN)
 * Cancel as NO-SHOW after 1h from start time — no refund
 */
router.put("/:id/admin-no-show", protect, adminOnly, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id).populate("slot");
    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    if (booking.status === "cancelled") {
      return res.status(400).json({ message: "Booking already cancelled" });
    }

    const now = new Date();
    const oneHourAfterStart = new Date(
      booking.startTime.getTime() + 60 * 60 * 1000
    );

    if (now < oneHourAfterStart) {
      return res.status(400).json({
        message:
          "No-show cancellation allowed only after 1 hour from the booking start time.",
      });
    }

    booking.status = "cancelled";
    booking.refundAmount = 0; // no refund
    // keep paymentStatus as "paid" if already paid

    await booking.save();

    const slot = await ParkingSlot.findById(booking.slot._id);
    if (slot) {
      slot.isAvailable = true;
      slot.currentBooking = null;
      await slot.save();

      const io = req.app.get("io");
      if (io) {
        io.emit("slotUpdated", {
          slotId: slot._id.toString(),
          isAvailable: slot.isAvailable,
        });
      }
    }

    res.json({
      message: "Booking cancelled as no-show. No refund provided.",
      booking,
    });
  } catch (err) {
    console.error("PUT /api/bookings/:id/admin-no-show error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
