// routes/slotRoutes.js
// const express = require("express");
// const router = express.Router();
// const ParkingSlot = require("../models/ParkingSlot");
// const { protect, admin } = require("../middleware/authMiddleware");

// GET /api/slots
// router.get("/", protect, async (req, res) => {
//   try {
//     const slots = await ParkingSlot.find().populate("currentBooking");
//     res.json(slots);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// });

// POST /api/slots (admin - create slot)
// router.post("/", protect, admin, async (req, res) => {
//   try {
//     const { slotNumber, level } = req.body;
//     if (!slotNumber) {
//       return res.status(400).json({ message: "slotNumber is required" });
//     }
//     const exists = await ParkingSlot.findOne({ slotNumber });
//     if (exists) {
//       return res.status(400).json({ message: "Slot already exists" });
//     }
//     const slot = await ParkingSlot.create({ slotNumber, level });
//     res.status(201).json(slot);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// });

// module.exports = router;


// backend/routes/slotRoutes.js
const express = require("express");
const router = express.Router();
const ParkingSlot = require("../models/ParkingSlot");
const { protect, adminOnly } = require("../middleware/authMiddleware");

// GET /api/slots - public (used by your frontend to show grid)
router.get("/", async (req, res) => {
  try {
    const slots = await ParkingSlot.find().sort({ slotNumber: 1 });
    res.json(slots);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// OPTIONAL: POST /api/slots - admin can create a new slot
router.post("/", protect, adminOnly, async (req, res) => {
  try {
    const { slotNumber } = req.body;

    if (!slotNumber) {
      return res.status(400).json({ message: "slotNumber is required" });
    }

    const existing = await ParkingSlot.findOne({ slotNumber });
    if (existing) {
      return res.status(400).json({ message: "Slot already exists" });
    }

    const slot = await ParkingSlot.create({
      slotNumber,
      isAvailable: true,
    });

    res.status(201).json(slot);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
