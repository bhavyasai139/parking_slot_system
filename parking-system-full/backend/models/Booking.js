// models/Booking.js
// const mongoose = require("mongoose");

// const bookingSchema = new mongoose.Schema(
//   {
//     user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
//     slot: { type: mongoose.Schema.Types.ObjectId, ref: "ParkingSlot", required: true },
//     startTime: { type: Date, required: true },
//     endTime: { type: Date, required: true },
//     status: {
//       type: String,
//       enum: ["pending", "confirmed", "cancelled"],
//       default: "pending"
//     },
//     paymentStatus: {
//       type: String,
//       enum: ["unpaid", "paid", "failed"],
//       default: "unpaid"
//     }
//   },
//   { timestamps: true }
// );

// module.exports = mongoose.model("Booking", bookingSchema);
// models/Booking.js
const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    slot: { type: mongoose.Schema.Types.ObjectId, ref: "ParkingSlot", required: true },
    startTime: { type: Date, required: true },
    endTime: { type: Date, required: true },

    // booking status
    status: {
      type: String,
      enum: ["pending", "confirmed", "cancelled"],
      default: "pending",
    },

    // payment info
    paymentStatus: {
      type: String,
      enum: ["unpaid", "paid", "refunded", "partial-refund", "failed"],
      default: "unpaid",
    },
    pricePerHour: { type: Number, default: 50 }, // simple flat rate
    totalAmount: { type: Number, default: 0 },   // total charge for booking
    paidAmount: { type: Number, default: 0 },    // actually paid
    refundAmount: { type: Number, default: 0 },  // refunded on cancellation
  },
  { timestamps: true }
);

module.exports = mongoose.model("Booking", bookingSchema);
