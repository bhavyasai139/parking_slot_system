// import React, { useEffect, useState } from "react";
// import axiosClient from "../api/axiosClient";
// import { io } from "socket.io-client";

// const socket = io("http://localhost:5000");

// const SlotGrid = () => {
//   const [slots, setSlots] = useState([]);
//   const [selectedSlot, setSelectedSlot] = useState(null);
//   const [startTime, setStartTime] = useState("");
//   const [endTime, setEndTime] = useState("");

//   const fetchSlots = async () => {
//     try {
//       const { data } = await axiosClient.get("/slots");
//       setSlots(data);
//     } catch (error) {
//       console.error("Error fetching slots", error);
//       if (error.response?.status === 401) {
//         alert("Session expired. Please login again.");
//       }
//     }
//   };

//   useEffect(() => {
//     fetchSlots();
//     socket.on("slotUpdated", (update) => {
//       setSlots((prev) =>
//         prev.map((s) =>
//           s._id === update.slotId ? { ...s, isAvailable: update.isAvailable } : s
//         )
//       );
//     });
//     return () => {
//       socket.off("slotUpdated");
//     };
//     // eslint-disable-next-line
//   }, []);

//   const bookSlot = async () => {
//     if (!selectedSlot || !startTime || !endTime) {
//       alert("Select a slot and enter start/end time");
//       return;
//     }
//     try {
//       await axiosClient.post("/bookings", {
//         slotId: selectedSlot._id,
//         startTime,
//         endTime
//       });
//       alert("Booked successfully");
//       fetchSlots();
//     } catch (error) {
//       alert(error.response?.data?.message || "Booking failed");
//     }
//   };

//   return (
//     <div className="slot-grid-container">
//       <h2>Parking Slots</h2>
//       <div
//         style={{
//           display: "grid",
//           gridTemplateColumns: "repeat(6, 1fr)",
//           gap: "8px"
//         }}
//       >
//         {slots.map((slot) => (
//           <button
//             key={slot._id}
//             style={{
//               padding: "10px",
//               borderRadius: "8px",
//               border:
//                 selectedSlot?._id === slot._id
//                   ? "2px solid blue"
//                   : "1px solid #ccc",
//               backgroundColor: slot.isAvailable ? "#c8f7c5" : "#f7c5c5",
//               cursor: slot.isAvailable ? "pointer" : "not-allowed"
//             }}
//             disabled={!slot.isAvailable}
//             onClick={() => setSelectedSlot(slot)}
//           >
//             <strong>{slot.slotNumber}</strong>
//             <br />
//             {slot.isAvailable ? "Available" : "Booked"}
//           </button>
//         ))}
//       </div>

//       <div style={{ marginTop: "20px" }}>
//         <h3>Booking Details</h3>
//         <p>Selected slot: {selectedSlot?.slotNumber || "None"}</p>
//         <div style={{ display: "flex", flexDirection: "column", gap: "8px", maxWidth: "300px" }}>
//           <label>
//             Start Time:
//             <input
//               type="datetime-local"
//               value={startTime}
//               onChange={(e) => setStartTime(e.target.value)}
//             />
//           </label>
//           <label>
//             End Time:
//             <input
//               type="datetime-local"
//               value={endTime}
//               onChange={(e) => setEndTime(e.target.value)}
//             />
//           </label>
//           <button onClick={bookSlot}>Book</button>
//         </div>
//       </div>
//     </div>
//   );
// };

// // export default SlotGrid;
// import React, { useEffect, useState } from "react";
// import axiosClient from "../api/axiosClient";
// import { io } from "socket.io-client";

// const socket = io("http://localhost:5000");

// const SlotGrid = () => {
//   const [slots, setSlots] = useState([]);
//   const [selectedSlot, setSelectedSlot] = useState(null);
//   const [startTime, setStartTime] = useState("");
//   const [endTime, setEndTime] = useState("");

//   const fetchSlots = async () => {
//     try {
//       const { data } = await axiosClient.get("/slots");
//       setSlots(data);
//     } catch (error) {
//       console.error("Error fetching slots", error);
//       if (error.response?.status === 401) {
//         alert("Session expired. Please login again.");
//       }
//     }
//   };

//   useEffect(() => {
//     fetchSlots();
//     socket.on("slotUpdated", (update) => {
//       setSlots((prev) =>
//         prev.map((s) =>
//           s._id === update.slotId ? { ...s, isAvailable: update.isAvailable } : s
//         )
//       );
//     });
//     return () => {
//       socket.off("slotUpdated");
//     };
//     // eslint-disable-next-line
//   }, []);

//   const bookSlot = async () => {
//     if (!selectedSlot || !startTime || !endTime) {
//       alert("Select a slot and enter start/end time");
//       return;
//     }
//     try {
//       await axiosClient.post("/bookings", {
//         slotId: selectedSlot._id,
//         startTime,
//         endTime,
//       });
//       alert("Booked successfully");
//       setSelectedSlot(null);
//       setStartTime("");
//       setEndTime("");
//       fetchSlots();
//     } catch (error) {
//       alert(error.response?.data?.message || "Booking failed");
//     }
//   };

//   return (
//     <div className="slot-grid-container">
//       <div className="slot-grid">
//         {slots.map((slot) => {
//           const isSelected = selectedSlot?._id === slot._id;
//           const classes = [
//             "slot-button",
//             !slot.isAvailable && "booked",
//             isSelected && "selected",
//           ]
//             .filter(Boolean)
//             .join(" ");

//           return (
//             <button
//               key={slot._id}
//               className={classes}
//               disabled={!slot.isAvailable}
//               onClick={() => setSelectedSlot(slot)}
//             >
//               <div className="slot-label">{slot.slotNumber}</div>
//               <div className="slot-status">
//                 {slot.isAvailable ? "Available" : "Booked"}
//               </div>
//             </button>
//           );
//         })}
//       </div>

//       <div className="booking-form">
//         <div className="booking-form-row">
//           <span>
//             Selected slot:{" "}
//             <strong>{selectedSlot?.slotNumber || "None selected"}</strong>
//           </span>
//         </div>
//         <div className="booking-form-row">
//           <label>
//             Start Time
//             <input
//               type="datetime-local"
//               value={startTime}
//               onChange={(e) => setStartTime(e.target.value)}
//             />
//           </label>
//         </div>
//         <div className="booking-form-row">
//           <label>
//             End Time
//             <input
//               type="datetime-local"
//               value={endTime}
//               onChange={(e) => setEndTime(e.target.value)}
//             />
//           </label>
//         </div>
//         <button className="btn-primary" type="button" onClick={bookSlot}>
//           Confirm Booking
//         </button>
//       </div>
//     </div>
//   );
// };

// export default SlotGrid;


// import React, { useEffect, useState } from "react";
// import axiosClient from "../api/axiosClient";
// import { io } from "socket.io-client";

// const socket = io("http://localhost:5000");

// const SlotGrid = () => {
//   const [slots, setSlots] = useState([]);
//   const [selectedSlot, setSelectedSlot] = useState(null);
//   const [startTime, setStartTime] = useState("");
//   const [endTime, setEndTime] = useState("");
//   const [loading, setLoading] = useState(false);

//   const fetchSlots = async () => {
//     try {
//       const { data } = await axiosClient.get("/slots");
//       setSlots(data);
//     } catch (error) {
//       console.error("Error fetching slots", error);
//       if (error.response?.status === 401) {
//         alert("Session expired. Please login again.");
//       }
//     }
//   };

//   useEffect(() => {
//     fetchSlots();
//     socket.on("slotUpdated", (update) => {
//       setSlots((prev) =>
//         prev.map((s) =>
//           s._id === update.slotId ? { ...s, isAvailable: update.isAvailable } : s
//         )
//       );
//     });
//     return () => {
//       socket.off("slotUpdated");
//     };
//     // eslint-disable-next-line
//   }, []);

//   const bookAndPay = async () => {
//     if (!selectedSlot || !startTime || !endTime) {
//       alert("Select a slot and enter both start & end time.");
//       return;
//     }
//     setLoading(true);
//     try {
//       // 1) create booking
//       const bookingRes = await axiosClient.post("/bookings", {
//         slotId: selectedSlot._id,
//         startTime,
//         endTime,
//       });

//       const booking = bookingRes.data;

//       // 2) pay for booking (simulate payment & confirm)
//       const payRes = await axiosClient.post("/payments/pay", {
//         bookingId: booking._id,
//       });

//       const paidBooking = payRes.data.booking;

//       alert(
//         `Booking confirmed for slot ${selectedSlot.slotNumber}.\n` +
//           `Amount paid: ${paidBooking.totalAmount} (₹${paidBooking.pricePerHour}/hr).`
//       );

//       // clear selection & refresh
//       setSelectedSlot(null);
//       setStartTime("");
//       setEndTime("");
//       fetchSlots();
//     } catch (error) {
//       console.error(error);
//       alert(error.response?.data?.message || "Booking/payment failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="slot-grid-container">
//       <div className="slot-grid">
//         {slots.map((slot) => {
//           const isSelected = selectedSlot?._id === slot._id;
//           const classes = [
//             "slot-button",
//             !slot.isAvailable && "booked",
//             isSelected && "selected",
//           ]
//             .filter(Boolean)
//             .join(" ");

//           return (
//             <button
//               key={slot._id}
//               className={classes}
//               disabled={!slot.isAvailable}
//               onClick={() => setSelectedSlot(slot)}
//             >
//               <div className="slot-label">{slot.slotNumber}</div>
//               <div className="slot-status">
//                 {slot.isAvailable ? "Available" : "Booked"}
//               </div>
//             </button>
//           );
//         })}
//       </div>

//       <div className="booking-form">
//         <div className="booking-form-row">
//           <span>
//             Selected slot:{" "}
//             <strong>{selectedSlot?.slotNumber || "None selected"}</strong>
//           </span>
//         </div>
//         <div className="booking-form-row">
//           <label>
//             Start Time
//             <input
//               type="datetime-local"
//               value={startTime}
//               onChange={(e) => setStartTime(e.target.value)}
//             />
//           </label>
//         </div>
//         <div className="booking-form-row">
//           <label>
//             End Time
//             <input
//               type="datetime-local"
//               value={endTime}
//               onChange={(e) => setEndTime(e.target.value)}
//             />
//           </label>
//         </div>
//         <button
//           className="btn-primary"
//           type="button"
//           onClick={bookAndPay}
//           disabled={loading}
//         >
//           {loading ? "Processing..." : "Confirm Booking & Pay"}
//         </button>
//       </div>
//     </div>
//   );
// };

// export default SlotGrid;


// import React, { useEffect, useState } from "react";
// import axiosClient from "../api/axiosClient";
// import { io } from "socket.io-client";

// const socket = io("http://localhost:5000");

// const SlotGrid = ({ selection, setSelection, onProceedToCharges }) => {
//   const [slots, setSlots] = useState([]);

//   const fetchSlots = async () => {
//     try {
//       const { data } = await axiosClient.get("/slots");
//       setSlots(data);
//     } catch (error) {
//       console.error("Error fetching slots", error);
//       if (error.response?.status === 401) {
//         alert("Session expired. Please login again.");
//       }
//     }
//   };

//   useEffect(() => {
//     fetchSlots();
//     socket.on("slotUpdated", (update) => {
//       setSlots((prev) =>
//         prev.map((s) =>
//           s._id === update.slotId ? { ...s, isAvailable: update.isAvailable } : s
//         )
//       );
//     });
//     return () => {
//       socket.off("slotUpdated");
//     };
//     // eslint-disable-next-line
//   }, []);

//   const handleSlotClick = (slot) => {
//     setSelection((prev) => ({ ...prev, slot }));
//   };

//   const handleStartChange = (e) => {
//     const value = e.target.value;
//     setSelection((prev) => ({ ...prev, startTime: value }));
//   };

//   const handleEndChange = (e) => {
//     const value = e.target.value;
//     setSelection((prev) => ({ ...prev, endTime: value }));
//   };

//   const { slot, startTime, endTime } = selection;

//   return (
//     <div className="slot-grid-container">
//       <div className="slot-grid">
//         {slots.map((s) => {
//           const isSelected = slot?._id === s._id;
//           const classes = [
//             "slot-button",
//             !s.isAvailable && "booked",
//             isSelected && "selected",
//           ]
//             .filter(Boolean)
//             .join(" ");

//           return (
//             <button
//               key={s._id}
//               className={classes}
//               disabled={!s.isAvailable}
//               onClick={() => handleSlotClick(s)}
//             >
//               <div className="slot-label">{s.slotNumber}</div>
//               <div className="slot-status">
//                 {s.isAvailable ? "Available" : "Booked"}
//               </div>
//             </button>
//           );
//         })}
//       </div>

//       <div className="booking-form">
//         <div className="booking-form-row">
//           <span>
//             Selected slot:{" "}
//             <strong>{slot?.slotNumber || "None selected"}</strong>
//           </span>
//         </div>
//         <div className="booking-form-row">
//           <label>
//             Start Time
//             <input
//               type="datetime-local"
//               value={startTime}
//               onChange={handleStartChange}
//             />
//           </label>
//         </div>
//         <div className="booking-form-row">
//           <label>
//             End Time
//             <input
//               type="datetime-local"
//               value={endTime}
//               onChange={handleEndChange}
//             />
//           </label>
//         </div>
//         <button
//           className="btn-primary"
//           type="button"
//           onClick={onProceedToCharges}
//         >
//           Continue to charges
//         </button>
//       </div>
//     </div>
//   );
// };

// export default SlotGrid;

// frontend/src/components/SlotGrid.js
import React, { useEffect, useState } from "react";
import axiosClient from "../api/axiosClient";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000");

const SlotGrid = ({ selection, setSelection, onProceedToCharges }) => {
  const [slots, setSlots] = useState([]);

  const fetchSlots = async () => {
    try {
      const { data } = await axiosClient.get("/slots");
      setSlots(data);
    } catch (error) {
      console.error("Error fetching slots", error);
      if (error.response?.status === 401) {
        alert("Session expired. Please login again.");
      }
    }
  };

  useEffect(() => {
    fetchSlots();
    socket.on("slotUpdated", (update) => {
      setSlots((prev) =>
        prev.map((s) =>
          s._id === update.slotId ? { ...s, isAvailable: update.isAvailable } : s
        )
      );
    });
    return () => {
      socket.off("slotUpdated");
    };
    // eslint-disable-next-line
  }, []);

  const handleSlotClick = (slot) => {
    setSelection((prev) => ({ ...prev, slot }));
  };

  const handleStartChange = (e) => {
    const value = e.target.value;
    setSelection((prev) => ({ ...prev, startTime: value }));
  };

  const handleEndChange = (e) => {
    const value = e.target.value;
    setSelection((prev) => ({ ...prev, endTime: value }));
  };

  const { slot, startTime, endTime } = selection;

  return (
    <div className="slot-grid-container">
      <div className="slot-grid">
        {slots.map((s) => {
          const isSelected = slot?._id === s._id;
          const classes = [
            "slot-button",
            !s.isAvailable && "booked",
            isSelected && "selected",
          ]
            .filter(Boolean)
            .join(" ");

          return (
            <button
              key={s._id}
              className={classes}
              disabled={!s.isAvailable}
              onClick={() => handleSlotClick(s)}
            >
              <div className="slot-label">{s.slotNumber}</div>
              <div className="slot-status">
                {s.isAvailable ? "Available" : "Booked"}
              </div>
            </button>
          );
        })}
      </div>

      <div className="booking-form">
        <div className="booking-form-row">
          <span>
            Selected slot:{" "}
            <strong>{slot?.slotNumber || "None selected"}</strong>
          </span>
        </div>
        <div className="booking-form-row">
          <label>
            Start Time
            <input
              type="datetime-local"
              value={startTime}
              onChange={handleStartChange}
            />
          </label>
        </div>
        <div className="booking-form-row">
          <label>
            End Time
            <input
              type="datetime-local"
              value={endTime}
              onChange={handleEndChange}
            />
          </label>
        </div>
        <button
          className="btn-primary"
          type="button"
          onClick={onProceedToCharges}
        >
          Continue to charges
        </button>
      </div>
    </div>
  );
};

export default SlotGrid;
