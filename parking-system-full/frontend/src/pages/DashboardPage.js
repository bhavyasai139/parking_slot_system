// import React from "react";
// import SlotGrid from "../components/SlotGrid";

// const DashboardPage = ({ onLogout }) => {
//   return (
//     <div>
//       <nav>
//         <h2>Parking Dashboard</h2>
//         <button onClick={onLogout}>Logout</button>
//       </nav>
//       <div className="app-container">
//         <SlotGrid />
//       </div>
//     </div>
//   );
// };

// export default DashboardPage;
// import React from "react";
// import SlotGrid from "../components/SlotGrid";

// const DashboardPage = ({ user, onLogout }) => {
//   const displayName = user?.name || "Guest";

//   return (
//     <div className="dashboard-layout">
//       <header className="dashboard-nav">
//         <div className="dashboard-nav-left">
//           <div className="brand-pill">P</div>
//           <div className="brand-text">
//             <span className="brand-title">ParkSmart</span>
//             <span className="brand-subtitle">Smart Parking Reservation</span>
//           </div>
//         </div>
//         <div className="dashboard-nav-right">
//           <div className="user-chip">
//             Signed in as <strong> {displayName}</strong>
//           </div>
//           <button className="btn-ghost" type="button" onClick={onLogout}>
//             Logout
//           </button>
//         </div>
//       </header>

//       <main className="dashboard-main">
//         <div className="dashboard-grid">
//           <section className="card">
//             <div className="card-header">
//               <div>
//                 <h2 className="card-title">Select your parking slot</h2>
//                 <p className="card-subtitle">
//                   Click on any available (green) slot, choose your time, and
//                   confirm the booking.
//                 </p>
//               </div>
//             </div>
//             <SlotGrid />
//           </section>

//           <aside className="card">
//             <div className="card-header">
//               <h2 className="card-title">Today&apos;s overview</h2>
//             </div>
//             <p className="card-subtitle" style={{ marginBottom: 12 }}>
//               Welcome, <strong>{displayName}</strong>. Choose your preferred
//               slot on the left and make sure your vehicle is parked only during
//               the selected time window.
//             </p>
//             <ul style={{ fontSize: 13, color: "#4b5563", paddingLeft: 18 }}>
//               <li>Slots marked in <strong>green</strong> are available.</li>
//               <li>Slots marked in <strong>red</strong> are already booked.</li>
//               <li>You must select both start and end time to book.</li>
//             </ul>
//             <div className="legend">
//               <span>
//                 <span className="legend-dot legend-free"></span> Available slot
//               </span>
//               <span>
//                 <span className="legend-dot legend-booked"></span> Booked slot
//               </span>
//             </div>
//           </aside>
//         </div>
//       </main>
//     </div>
//   );
// };

// export default DashboardPage;

// import React from "react";
// import SlotGrid from "../components/SlotGrid";
// import MyBookings from "../components/MyBookings";

// const DashboardPage = ({ user, onLogout }) => {
//   const displayName = user?.name || "Guest";

//   return (
//     <div className="dashboard-layout">
//       <header className="dashboard-nav">
//         <div className="dashboard-nav-left">
//           <div className="brand-pill">P</div>
//           <div className="brand-text">
//             <span className="brand-title">ParkSmart</span>
//             <span className="brand-subtitle">Smart Parking Reservation</span>
//           </div>
//         </div>
//         <div className="dashboard-nav-right">
//           <div className="user-chip">
//             Signed in as <strong> {displayName}</strong>
//           </div>
//           <button className="btn-ghost" type="button" onClick={onLogout}>
//             Logout
//           </button>
//         </div>
//       </header>

//       <main className="dashboard-main">
//         <div className="dashboard-grid">
//           <section className="card">
//             <div className="card-header">
//               <div>
//                 <h2 className="card-title">Select your parking slot</h2>
//                 <p className="card-subtitle">
//                   Click on any available (green) slot, choose your time, and
//                   confirm the booking with payment.
//                 </p>
//               </div>
//             </div>
//             <SlotGrid />
//           </section>

//           <aside className="card">
//             <div className="card-header">
//               <h2 className="card-title">Today&apos;s overview</h2>
//             </div>
//             <p className="card-subtitle" style={{ marginBottom: 12 }}>
//               Welcome, <strong>{displayName}</strong>. Choose your preferred
//               slot on the left and make sure your vehicle is parked only during
//               the selected time window.
//             </p>
//             <ul style={{ fontSize: 13, color: "#4b5563", paddingLeft: 18 }}>
//               <li>Slots marked in <strong>green</strong> are available.</li>
//               <li>Slots marked in <strong>red</strong> are already booked.</li>
//               <li>
//                 You must select both start and end time to book and pay.
//               </li>
//               <li>
//                 Refunds: 100% if cancelled &gt; 2 hours before start, 50% if
//                 within 2 hours, no refund after start time.
//               </li>
//             </ul>
//             <div className="legend">
//               <span>
//                 <span className="legend-dot legend-free"></span> Available slot
//               </span>
//               <span>
//                 <span className="legend-dot legend-booked"></span> Booked slot
//               </span>
//             </div>

//             <MyBookings />
//           </aside>
//         </div>
//       </main>
//     </div>
//   );
// };

// export default DashboardPage;

// import React, { useState } from "react";
// import SlotGrid from "../components/SlotGrid";
// import MyBookings from "../components/MyBookings";
// import axiosClient from "../api/axiosClient";

// const pricePerHour = 50; // must match backend!

// // Small helper to format date/time
// const formatDateTime = (dt) => {
//   if (!dt) return "-";
//   const d = new Date(dt);
//   return d.toLocaleString();
// };

// // Step 2 component – review charges
// const ChargesStep = ({
//   selection,
//   quote,
//   onBack,
//   onConfirmCharges,
//   loading,
// }) => {
//   const { slot, startTime, endTime } = selection;

//   return (
//     <div>
//       <div className="card-header">
//         <div>
//           <h2 className="card-title">Review your charges</h2>
//           <p className="card-subtitle">
//             Verify the selected slot and timing before proceeding to payment.
//           </p>
//         </div>
//       </div>

//       <div style={{ fontSize: 14, marginTop: 8 }}>
//         <p>
//           <strong>Slot:</strong> {slot?.slotNumber}
//         </p>
//         <p>
//           <strong>Start:</strong> {formatDateTime(startTime)}
//         </p>
//         <p>
//           <strong>End:</strong> {formatDateTime(endTime)}
//         </p>
//         <p>
//           <strong>Duration:</strong> {quote.hours} hour(s)
//         </p>
//         <p>
//           <strong>Rate:</strong> ₹{pricePerHour}/hour
//         </p>
//         <p>
//           <strong>Total amount:</strong> ₹{quote.totalAmount}
//         </p>
//       </div>

//       <div style={{ marginTop: 18, display: "flex", gap: 10 }}>
//         <button className="btn-ghost" type="button" onClick={onBack}>
//           ← Change selection
//         </button>
//         <button
//           className="btn-primary"
//           type="button"
//           onClick={onConfirmCharges}
//           disabled={loading}
//         >
//           {loading ? "Creating booking..." : "Confirm & go to payment"}
//         </button>
//       </div>
//     </div>
//   );
// };

// // Step 3 component – payment form
// const PaymentStep = ({ booking, selection, quote, onBack, onSuccess }) => {
//   const [nameOnCard, setNameOnCard] = useState("");
//   const [cardNumber, setCardNumber] = useState("");
//   const [expiry, setExpiry] = useState("");
//   const [cvv, setCvv] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handlePay = async () => {
//     if (!nameOnCard || !cardNumber || !expiry || !cvv) {
//       alert("Please fill in all payment details.");
//       return;
//     }

//     try {
//       setLoading(true);
//       const { data } = await axiosClient.post("/payments/pay", {
//         bookingId: booking._id,
//       });
//       const paidBooking = data.booking;
//       alert(
//         `Payment successful! Booking confirmed.\n` +
//           `Slot: ${selection.slot.slotNumber}\n` +
//           `Amount paid: ₹${paidBooking.totalAmount}`
//       );
//       onSuccess();
//     } catch (err) {
//       console.error(err);
//       alert(err.response?.data?.message || "Payment failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div>
//       <div className="card-header">
//         <div>
//           <h2 className="card-title">Payment details</h2>
//           <p className="card-subtitle">
//             Enter your card details to complete the payment.
//           </p>
//         </div>
//       </div>

//       <div style={{ fontSize: 14, marginTop: 8, marginBottom: 10 }}>
//         <p>
//           <strong>Slot:</strong> {selection.slot?.slotNumber}
//         </p>
//         <p>
//           <strong>Time:</strong> {formatDateTime(selection.startTime)} →{" "}
//           {formatDateTime(selection.endTime)}
//         </p>
//         <p>
//           <strong>Total to pay:</strong> ₹{quote.totalAmount}
//         </p>
//       </div>

//       <div className="booking-form">
//         <div className="booking-form-row">
//           <label>
//             Name on card
//             <input
//               type="text"
//               value={nameOnCard}
//               onChange={(e) => setNameOnCard(e.target.value)}
//               placeholder="K Deekshitha"
//             />
//           </label>
//         </div>
//         <div className="booking-form-row">
//           <label>
//             Card number
//             <input
//               type="text"
//               value={cardNumber}
//               onChange={(e) => setCardNumber(e.target.value)}
//               placeholder="1111 2222 3333 4444"
//             />
//           </label>
//         </div>
//         <div
//           className="booking-form-row"
//           style={{ display: "flex", gap: 8, alignItems: "center" }}
//         >
//           <label style={{ flex: 1 }}>
//             Expiry
//             <input
//               type="text"
//               value={expiry}
//               onChange={(e) => setExpiry(e.target.value)}
//               placeholder="MM/YY"
//             />
//           </label>
//           <label style={{ flex: 1 }}>
//             CVV
//             <input
//               type="password"
//               value={cvv}
//               onChange={(e) => setCvv(e.target.value)}
//               placeholder="123"
//             />
//           </label>
//         </div>
//       </div>

//       <div style={{ marginTop: 16, display: "flex", gap: 10 }}>
//         <button className="btn-ghost" type="button" onClick={onBack}>
//           ← Back to charges
//         </button>
//         <button
//           className="btn-primary"
//           type="button"
//           onClick={handlePay}
//           disabled={loading}
//         >
//           {loading ? "Processing..." : "Confirm payment"}
//         </button>
//       </div>
//     </div>
//   );
// };

// const DashboardPage = ({ user, onLogout }) => {
//   const displayName = user?.name || "Guest";

//   // step: "select" -> "charges" -> "payment"
//   const [step, setStep] = useState("select");

//   // selected slot + times
//   const [selection, setSelection] = useState({
//     slot: null,
//     startTime: "",
//     endTime: "",
//   });

//   // quote details
//   const [quote, setQuote] = useState({
//     hours: 0,
//     totalAmount: 0,
//   });

//   // booking returned from backend (after charges confirm)
//   const [booking, setBooking] = useState(null);

//   const [creatingBooking, setCreatingBooking] = useState(false);

//   // Step 1 → Step 2: compute hours & total and go to charges page
//   const handleProceedToCharges = () => {
//     const { slot, startTime, endTime } = selection;
//     if (!slot || !startTime || !endTime) {
//       alert("Please select a slot and enter both start and end time.");
//       return;
//     }
//     const start = new Date(startTime);
//     const end = new Date(endTime);
//     if (isNaN(start.getTime()) || isNaN(end.getTime())) {
//       alert("Invalid date/time.");
//       return;
//     }
//     if (end <= start) {
//       alert("End time must be after start time.");
//       return;
//     }

//     const diffMs = end - start;
//     const hours = Math.ceil(diffMs / (1000 * 60 * 60));
//     const totalAmount = hours * pricePerHour;
//     setQuote({ hours, totalAmount });
//     setStep("charges");
//   };

//   // Step 2: confirm, create booking on backend, go to payment page
//   const handleConfirmCharges = async () => {
//     try {
//       setCreatingBooking(true);
//       const { slot, startTime, endTime } = selection;
//       const res = await axiosClient.post("/bookings", {
//         slotId: slot._id,
//         startTime,
//         endTime,
//       });
//       setBooking(res.data);
//       setStep("payment");
//     } catch (err) {
//       console.error(err);
//       alert(err.response?.data?.message || "Failed to create booking");
//     } finally {
//       setCreatingBooking(false);
//     }
//   };

//   // After successful payment, reset back to selection view
//   const handlePaymentSuccess = () => {
//     setStep("select");
//     setSelection({ slot: null, startTime: "", endTime: "" });
//     setQuote({ hours: 0, totalAmount: 0 });
//     setBooking(null);
//   };

//   return (
//     <div className="dashboard-layout">
//       <header className="dashboard-nav">
//         <div className="dashboard-nav-left">
//           <div className="brand-pill">P</div>
//           <div className="brand-text">
//             <span className="brand-title">ParkSmart</span>
//             <span className="brand-subtitle">Smart Parking Reservation</span>
//           </div>
//         </div>
//         <div className="dashboard-nav-right">
//           <div className="user-chip">
//             Signed in as <strong> {displayName}</strong>
//           </div>
//           <button className="btn-ghost" type="button" onClick={onLogout}>
//             Logout
//           </button>
//         </div>
//       </header>

//       <main className="dashboard-main">
//         <div className="dashboard-grid">
//           <section className="card">
//             {step === "select" && (
//               <>
//                 <div className="card-header">
//                   <div>
//                     <h2 className="card-title">Select your parking slot</h2>
//                     <p className="card-subtitle">
//                       Choose an available slot, set your time, then continue to
//                       see the charges.
//                     </p>
//                   </div>
//                 </div>
//                 <SlotGrid
//                   selection={selection}
//                   setSelection={setSelection}
//                   onProceedToCharges={handleProceedToCharges}
//                 />
//               </>
//             )}

//             {step === "charges" && (
//               <ChargesStep
//                 selection={selection}
//                 quote={quote}
//                 onBack={() => setStep("select")}
//                 onConfirmCharges={handleConfirmCharges}
//                 loading={creatingBooking}
//               />
//             )}

//             {step === "payment" && booking && (
//               <PaymentStep
//                 booking={booking}
//                 selection={selection}
//                 quote={quote}
//                 onBack={() => setStep("charges")}
//                 onSuccess={handlePaymentSuccess}
//               />
//             )}
//           </section>

//           <aside className="card">
//             <div className="card-header">
//               <h2 className="card-title">Today&apos;s overview</h2>
//             </div>
//             <p className="card-subtitle" style={{ marginBottom: 12 }}>
//               Welcome, <strong>{displayName}</strong>. Follow the steps: select
//               a slot, review the charges, and complete your payment.
//             </p>
//             <ul style={{ fontSize: 13, color: "#4b5563", paddingLeft: 18 }}>
//               <li>Slots marked in <strong>green</strong> are available.</li>
//               <li>Slots marked in <strong>red</strong> are already booked.</li>
//               <li>
//                 Refunds: 100% if cancelled &gt; 2 hours before start, 50% if
//                 within 2 hours, no refund after start time.
//               </li>
//             </ul>
//             <div className="legend">
//               <span>
//                 <span className="legend-dot legend-free"></span> Available slot
//               </span>
//               <span>
//                 <span className="legend-dot legend-booked"></span> Booked slot
//               </span>
//             </div>

//             <MyBookings />
//           </aside>
//         </div>
//       </main>
//     </div>
//   );
// };

// export default DashboardPage;

// import React, { useState } from "react";
// import SlotGrid from "../components/SlotGrid";
// import MyBookings from "../components/MyBookings";
// import axiosClient from "../api/axiosClient";

// const pricePerHour = 50; // must match backend!

// const formatDateTime = (dt) => {
//   if (!dt) return "-";
//   const d = new Date(dt);
//   return d.toLocaleString();
// };

// Step 2 component – review charges
// const ChargesStep = ({
//   selection,
//   quote,
//   onBack,
//   onConfirmCharges,
//   loading,
// }) => {
//   const { slot, startTime, endTime } = selection;

//   return (
//     <div>
//       <div className="card-header">
//         <div>
//           <h2 className="card-title">Review your charges</h2>
//           <p className="card-subtitle">
//             Check your slot, timing, and cost before you continue to payment.
//           </p>
//         </div>
//       </div>

//       <div style={{ fontSize: 14, marginTop: 8 }}>
//         <p>
//           <strong>Slot:</strong> {slot?.slotNumber}
//         </p>
//         <p>
//           <strong>Start:</strong> {formatDateTime(startTime)}
//         </p>
//         <p>
//           <strong>End:</strong> {formatDateTime(endTime)}
//         </p>
//         <p>
//           <strong>Duration:</strong> {quote.hours} hour(s)
//         </p>
//         <p>
//           <strong>Rate:</strong> ₹{pricePerHour}/hour
//         </p>
//         <p>
//           <strong>Total amount:</strong> ₹{quote.totalAmount}
//         </p>
//       </div>

//       <div style={{ marginTop: 18, display: "flex", gap: 10 }}>
//         <button className="btn-ghost" type="button" onClick={onBack}>
//           ← Change selection
//         </button>
//         <button
//           className="btn-primary"
//           type="button"
//           onClick={onConfirmCharges}
//           disabled={loading}
//         >
//           {loading ? "Creating booking..." : "Confirm & go to payment"}
//         </button>
//       </div>
//     </div>
//   );
// };

// Step 3 component – payment form
// const PaymentStep = ({
//   booking,
//   selection,
//   quote,
//   onBack,
//   onCancelBooking,
//   onSuccess,
// }) => {
//   const [nameOnCard, setNameOnCard] = useState("");
//   const [cardNumber, setCardNumber] = useState("");
//   const [expiry, setExpiry] = useState("");
//   const [cvv, setCvv] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [cancelling, setCancelling] = useState(false);

//   const handlePay = async () => {
//     if (!nameOnCard || !cardNumber || !expiry || !cvv) {
//       alert("Please fill in all payment details.");
//       return;
//     }

//     try {
//       setLoading(true);
//       const { data } = await axiosClient.post("/payments/pay", {
//         bookingId: booking._id,
//       });
//       const paidBooking = data.booking;
//       alert(
//         `Payment successful! Booking confirmed.\n` +
//           `Slot: ${selection.slot.slotNumber}\n` +
//           `Amount paid: ₹${paidBooking.totalAmount}`
//       );
//       onSuccess();
//     } catch (err) {
//       console.error(err);
//       alert(err.response?.data?.message || "Payment failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleCancelPayment = async () => {
//     if (
//       !window.confirm(
//         "Do you want to cancel this booking and go back to the dashboard?"
//       )
//     )
//       return;

//     try {
//       setCancelling(true);
//       const { data } = await axiosClient.put(
//         `/bookings/${booking._id}/cancel`
//       );
//       alert(data.message || "Booking cancelled.");
//       onCancelBooking();
//     } catch (err) {
//       console.error(err);
//       alert(err.response?.data?.message || "Cancellation failed");
//     } finally {
//       setCancelling(false);
//     }
//   };

//   return (
//     <div>
//       <div className="card-header">
//         <div>
//           <h2 className="card-title">Payment details</h2>
//           <p className="card-subtitle">
//             Enter your card details to complete your booking, or cancel if you
//             changed your mind.
//           </p>
//         </div>
//       </div>

//       <div style={{ fontSize: 14, marginTop: 8, marginBottom: 10 }}>
//         <p>
//           <strong>Slot:</strong> {selection.slot?.slotNumber}
//         </p>
//         <p>
//           <strong>Time:</strong> {formatDateTime(selection.startTime)} →{" "}
//           {formatDateTime(selection.endTime)}
//         </p>
//         <p>
//           <strong>Total to pay:</strong> ₹{quote.totalAmount}
//         </p>
//       </div>

//       <div className="booking-form">
//         <div className="booking-form-row">
//           <label>
//             Name on card
//             <input
//               type="text"
//               value={nameOnCard}
//               onChange={(e) => setNameOnCard(e.target.value)}
//               placeholder="K Deekshitha"
//             />
//           </label>
//         </div>
//         <div className="booking-form-row">
//           <label>
//             Card number
//             <input
//               type="text"
//               value={cardNumber}
//               onChange={(e) => setCardNumber(e.target.value)}
//               placeholder="1111 2222 3333 4444"
//             />
//           </label>
//         </div>
//         <div
//           className="booking-form-row"
//           style={{ display: "flex", gap: 8, alignItems: "center" }}
//         >
//           <label style={{ flex: 1 }}>
//             Expiry
//             <input
//               type="text"
//               value={expiry}
//               onChange={(e) => setExpiry(e.target.value)}
//               placeholder="MM/YY"
//             />
//           </label>
//           <label style={{ flex: 1 }}>
//             CVV
//             <input
//               type="password"
//               value={cvv}
//               onChange={(e) => setCvv(e.target.value)}
//               placeholder="123"
//             />
//           </label>
//         </div>
//       </div>

//       <div
//         style={{
//           marginTop: 16,
//           display: "flex",
//           gap: 10,
//           justifyContent: "space-between",
//         }}
//       >
//         <button className="btn-ghost" type="button" onClick={onBack}>
//           ← Back to charges
//         </button>
//         <div style={{ display: "flex", gap: 8 }}>
//           <button
//             className="btn-ghost"
//             type="button"
//             onClick={handleCancelPayment}
//             disabled={cancelling || loading}
//           >
//             {cancelling ? "Cancelling..." : "Cancel payment"}
//           </button>
//           <button
//             className="btn-primary"
//             type="button"
//             onClick={handlePay}
//             disabled={loading || cancelling}
//           >
//             {loading ? "Processing..." : "Proceed payment"}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// const DashboardPage = ({ user, onLogout }) => {
//   const displayName = user?.name || "Guest";

//   // view: "home" or "booking"
//   const [view, setView] = useState("home");

//   // step: "select" -> "charges" -> "payment" (inside booking flow)
//   const [step, setStep] = useState("select");

//   const [selection, setSelection] = useState({
//     slot: null,
//     startTime: "",
//     endTime: "",
//   });

//   const [quote, setQuote] = useState({
//     hours: 0,
//     totalAmount: 0,
//   });

//   const [booking, setBooking] = useState(null);
//   const [creatingBooking, setCreatingBooking] = useState(false);

//   const handleProceedToCharges = () => {
//     const { slot, startTime, endTime } = selection;
//     if (!slot || !startTime || !endTime) {
//       alert("Please select a slot and enter both start and end time.");
//       return;
//     }
//     const start = new Date(startTime);
//     const end = new Date(endTime);
//     if (isNaN(start.getTime()) || isNaN(end.getTime())) {
//       alert("Invalid date/time.");
//       return;
//     }
//     if (end <= start) {
//       alert("End time must be after start time.");
//       return;
//     }

//     const diffMs = end - start;
//     const hours = Math.ceil(diffMs / (1000 * 60 * 60));
//     const totalAmount = hours * pricePerHour;
//     setQuote({ hours, totalAmount });
//     setStep("charges");
//   };

//   const handleConfirmCharges = async () => {
//     try {
//       setCreatingBooking(true);
//       const { slot, startTime, endTime } = selection;
//       const res = await axiosClient.post("/bookings", {
//         slotId: slot._id,
//         startTime,
//         endTime,
//       });
//       setBooking(res.data);
//       setStep("payment");
//     } catch (err) {
//       console.error(err);
//       alert(err.response?.data?.message || "Failed to create booking");
//     } finally {
//       setCreatingBooking(false);
//     }
//   };

//   const resetFlow = () => {
//     setStep("select");
//     setSelection({ slot: null, startTime: "", endTime: "" });
//     setQuote({ hours: 0, totalAmount: 0 });
//     setBooking(null);
//   };

//   const handlePaymentSuccess = () => {
//     resetFlow();
//     setView("home");
//   };

//   const handleCancelBookingFromPayment = () => {
//     resetFlow();
//     setView("home");
//   };

//   return (
//     <div className="dashboard-layout">
//       <header className="dashboard-nav">
//         <div className="dashboard-nav-left">
//           <div className="brand-pill">P</div>
//           <div className="brand-text">
//             <span className="brand-title">ParkSmart</span>
//             <span className="brand-subtitle">Smart Parking Reservation</span>
//           </div>
//         </div>
//         <div className="dashboard-nav-right">
//           <div className="user-chip">
//             Signed in as <strong>{displayName}</strong>
//           </div>
//           <button className="btn-ghost" type="button" onClick={onLogout}>
//             Logout
//           </button>
//         </div>
//       </header>

//       <main className="dashboard-main">
//         <div className="dashboard-grid">
//           {/* LEFT SIDE – dashboard or booking flow */}
//           <section className="card">
//             {view === "home" && (
//               <>
//                 <div className="card-header">
//                   <div>
//                     <h2 className="card-title">Welcome, {displayName} 👋</h2>
//                     <p className="card-subtitle">
//                       Your personal parking dashboard. Start a new booking or
//                       manage your existing reservations.
//                     </p>
//                   </div>
//                 </div>
//                 <div style={{ marginTop: 16, fontSize: 14 }}>
//                   <p>
//                     Choose what you want to do today. You can always come back
//                     to this screen after completing a booking or payment.
//                   </p>
//                   <div
//                     style={{
//                       display: "flex",
//                       flexDirection: "column",
//                       gap: 10,
//                       marginTop: 18,
//                     }}
//                   >
//                     <button
//                       type="button"
//                       className="btn-primary"
//                       onClick={() => {
//                         setView("booking");
//                         setStep("select");
//                       }}
//                     >
//                       🚗 Book a new parking slot
//                     </button>
//                     <button
//                       type="button"
//                       className="btn-ghost"
//                       onClick={() => {
//                         const el = document.getElementById("my-bookings-panel");
//                         if (el) el.scrollIntoView({ behavior: "smooth" });
//                       }}
//                     >
//                       📄 View my bookings
//                     </button>
//                   </div>
//                 </div>
//               </>
//             )}

//             {view === "booking" && (
//               <>
//                 {step === "select" && (
//                   <>
//                     <div className="card-header">
//                       <div>
//                         <h2 className="card-title">Select your parking slot</h2>
//                         <p className="card-subtitle">
//                           Choose an available slot, set your time, then continue
//                           to see the charges.
//                         </p>
//                       </div>
//                       <button
//                         type="button"
//                         className="btn-ghost"
//                         onClick={() => {
//                           resetFlow();
//                           setView("home");
//                         }}
//                       >
//                         ← Back to dashboard
//                       </button>
//                     </div>
//                     <SlotGrid
//                       selection={selection}
//                       setSelection={setSelection}
//                       onProceedToCharges={handleProceedToCharges}
//                     />
//                   </>
//                 )}

//                 {step === "charges" && (
//                   <ChargesStep
//                     selection={selection}
//                     quote={quote}
//                     onBack={() => setStep("select")}
//                     onConfirmCharges={handleConfirmCharges}
//                     loading={creatingBooking}
//                   />
//                 )}

//                 {step === "payment" && booking && (
//                   <PaymentStep
//                     booking={booking}
//                     selection={selection}
//                     quote={quote}
//                     onBack={() => setStep("charges")}
//                     onCancelBooking={handleCancelBookingFromPayment}
//                     onSuccess={handlePaymentSuccess}
//                   />
//                 )}
//               </>
//             )}
//           </section>

//           {/* RIGHT SIDE – car hero + my bookings */}
//           <aside className="card">
//             <div className="hero-card">
//               <div className="hero-text">
//                 <div className="hero-title">Smooth parking experience</div>
//                 <div className="hero-subtitle">
//                   Reserve your slot in a few clicks, avoid queues, and park
//                   like a VIP every time.
//                 </div>
//               </div>
//               <div className="hero-illustration">
//                 <div className="car-circle">🚗</div>
//                 <div className="car-shadow" />
//               </div>
//             </div>

//             <div className="legend">
//               <span>
//                 <span className="legend-dot legend-free"></span> Available slot
//               </span>
//               <span>
//                 <span className="legend-dot legend-booked"></span> Booked slot
//               </span>
//             </div>

//             <div id="my-bookings-panel" style={{ marginTop: 16 }}>
//               <MyBookings />
//             </div>
//           </aside>
//         </div>
//       </main>
//     </div>
//   );
// };

// export default DashboardPage;


import React, { useState } from "react";
import SlotGrid from "../components/SlotGrid";
import MyBookings from "../components/MyBookings";
import axiosClient from "../api/axiosClient";

const pricePerHour = 50; // must match backend!

const formatDateTime = (dt) => {
  if (!dt) return "-";
  const d = new Date(dt);
  return d.toLocaleString();
};

// Step 2 – review charges
const ChargesStep = ({ selection, quote, onBack, onConfirmCharges, loading }) => {
  const { slot, startTime, endTime } = selection;

  return (
    <div>
      <div className="card-header">
        <div>
          <h2 className="card-title">Review your charges</h2>
          <p className="card-subtitle">
            Check your slot, timing, and cost before you continue to payment.
          </p>
        </div>
      </div>

      <div style={{ fontSize: 14, marginTop: 8 }}>
        <p>
          <strong>Slot:</strong> {slot?.slotNumber}
        </p>
        <p>
          <strong>Start:</strong> {formatDateTime(startTime)}
        </p>
        <p>
          <strong>End:</strong> {formatDateTime(endTime)}
        </p>
        <p>
          <strong>Duration:</strong> {quote.hours} hour(s)
        </p>
        <p>
          <strong>Rate:</strong> ₹{pricePerHour}/hour
        </p>
        <p>
          <strong>Total amount:</strong> ₹{quote.totalAmount}
        </p>
      </div>

      <div style={{ marginTop: 18, display: "flex", gap: 10 }}>
        <button className="btn-ghost" type="button" onClick={onBack}>
          ← Change selection
        </button>
        <button
          className="btn-primary"
          type="button"
          onClick={onConfirmCharges}
          disabled={loading}
        >
          {loading ? "Creating booking..." : "Confirm & go to payment"}
        </button>
      </div>
    </div>
  );
};

// Step 3 – payment
const PaymentStep = ({
  booking,
  selection,
  quote,
  onBack,
  onCancelBooking,
  onSuccess,
}) => {
  const [nameOnCard, setNameOnCard] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [loading, setLoading] = useState(false);
  const [cancelling, setCancelling] = useState(false);

  const handlePay = async () => {
    if (!nameOnCard || !cardNumber || !expiry || !cvv) {
      alert("Please fill in all payment details.");
      return;
    }

    try {
      setLoading(true);
      const { data } = await axiosClient.post("/payments/pay", {
        bookingId: booking._id,
      });
      const paidBooking = data.booking;
      alert(
        `Payment successful! Booking confirmed.\n` +
          `Slot: ${selection.slot.slotNumber}\n` +
          `Amount paid: ₹${paidBooking.totalAmount}`
      );
      onSuccess();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Payment failed");
    } finally {
      setLoading(false);
    }
  };

  const handleCancelPayment = async () => {
    if (
      !window.confirm(
        "Do you want to cancel this booking and go back to the dashboard?"
      )
    )
      return;

    try {
      setCancelling(true);
      const { data } = await axiosClient.put(
        `/bookings/${booking._id}/cancel`
      );
      alert(data.message || "Booking cancelled.");
      onCancelBooking();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Cancellation failed");
    } finally {
      setCancelling(false);
    }
  };

  return (
    <div>
      <div className="card-header">
        <div>
          <h2 className="card-title">Payment details</h2>
          <p className="card-subtitle">
            Enter your card details to complete your booking, or cancel if you
            changed your mind.
          </p>
        </div>
      </div>

      <div style={{ fontSize: 14, marginTop: 8, marginBottom: 10 }}>
        <p>
          <strong>Slot:</strong> {selection.slot?.slotNumber}
        </p>
        <p>
          <strong>Time:</strong> {formatDateTime(selection.startTime)} →{" "}
          {formatDateTime(selection.endTime)}
        </p>
        <p>
          <strong>Total to pay:</strong> ₹{quote.totalAmount}
        </p>
      </div>

      <div className="booking-form">
        <div className="booking-form-row">
          <label>
            Name on card
            <input
              type="text"
              value={nameOnCard}
              onChange={(e) => setNameOnCard(e.target.value)}
              placeholder="K Deekshitha"
            />
          </label>
        </div>
        <div className="booking-form-row">
          <label>
            Card number
            <input
              type="text"
              value={cardNumber}
              onChange={(e) => setCardNumber(e.target.value)}
              placeholder="1111 2222 3333 4444"
            />
          </label>
        </div>
        <div
          className="booking-form-row"
          style={{ display: "flex", gap: 8, alignItems: "center" }}
        >
          <label style={{ flex: 1 }}>
            Expiry
            <input
              type="text"
              value={expiry}
              onChange={(e) => setExpiry(e.target.value)}
              placeholder="MM/YY"
            />
          </label>
          <label style={{ flex: 1 }}>
            CVV
            <input
              type="password"
              value={cvv}
              onChange={(e) => setCvv(e.target.value)}
              placeholder="123"
            />
          </label>
        </div>
      </div>

      <div
        style={{
          marginTop: 16,
          display: "flex",
          gap: 10,
          justifyContent: "space-between",
        }}
      >
        <button className="btn-ghost" type="button" onClick={onBack}>
          ← Back to charges
        </button>
        <div style={{ display: "flex", gap: 8 }}>
          <button
            className="btn-ghost"
            type="button"
            onClick={handleCancelPayment}
            disabled={cancelling || loading}
          >
            {cancelling ? "Cancelling..." : "Cancel payment"}
          </button>
          <button
            className="btn-primary"
            type="button"
            onClick={handlePay}
            disabled={loading || cancelling}
          >
            {loading ? "Processing..." : "Proceed payment"}
          </button>
        </div>
      </div>
    </div>
  );
};

const DashboardPage = ({ user, onLogout, theme, onToggleTheme }) => {
  const displayName = user?.name || "Guest";

  // view: "home" | "booking" | "my-bookings"
  const [view, setView] = useState("home");

  // step for booking flow
  const [step, setStep] = useState("select");

  const [selection, setSelection] = useState({
    slot: null,
    startTime: "",
    endTime: "",
  });

  const [quote, setQuote] = useState({
    hours: 0,
    totalAmount: 0,
  });

  const [booking, setBooking] = useState(null);
  const [creatingBooking, setCreatingBooking] = useState(false);

  const handleProceedToCharges = () => {
    const { slot, startTime, endTime } = selection;
    if (!slot || !startTime || !endTime) {
      alert("Please select a slot and enter both start and end time.");
      return;
    }
    const start = new Date(startTime);
    const end = new Date(endTime);
    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
      alert("Invalid date/time.");
      return;
    }
    if (end <= start) {
      alert("End time must be after start time.");
      return;
    }

    const diffMs = end - start;
    const hours = Math.ceil(diffMs / (1000 * 60 * 60));
    const totalAmount = hours * pricePerHour;
    setQuote({ hours, totalAmount });
    setStep("charges");
  };

  const handleConfirmCharges = async () => {
    try {
      setCreatingBooking(true);
      const { slot, startTime, endTime } = selection;
      const res = await axiosClient.post("/bookings", {
        slotId: slot._id,
        startTime,
        endTime,
      });
      setBooking(res.data);
      setStep("payment");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to create booking");
    } finally {
      setCreatingBooking(false);
    }
  };

  const resetFlow = () => {
    setStep("select");
    setSelection({ slot: null, startTime: "", endTime: "" });
    setQuote({ hours: 0, totalAmount: 0 });
    setBooking(null);
  };

  const handlePaymentSuccess = () => {
    resetFlow();
    setView("home");
  };

  const handleCancelBookingFromPayment = () => {
    resetFlow();
    setView("home");
  };

  return (
    <div className="dashboard-layout">
      <header className="dashboard-nav">
        <div className="dashboard-nav-left">
          <div className="brand-pill">P</div>
          <div className="brand-text">
            <span className="brand-title">ParkSmart</span>
            <span className="brand-subtitle">Smart Parking Reservation</span>
          </div>
        </div>
        <div className="dashboard-nav-right">
          <div className="user-chip">
            Signed in as <strong>{displayName}</strong>
          </div>
          <button
            className="btn-ghost"
            type="button"
            onClick={onToggleTheme}
            style={{ fontSize: 11 }}
          >
            {theme === "dark" ? "☀ Light mode" : "🌙 Dark mode"}
          </button>
          <button className="btn-ghost" type="button" onClick={onLogout}>
            Logout
          </button>
        </div>
      </header>

      <main className="dashboard-main">
        <div className="dashboard-grid">
          {/* LEFT SIDE – changes based on view */}
          <section className="card">
            {view === "home" && (
              <>
                <div className="card-header">
                  <div>
                    <h2 className="card-title">Welcome, {displayName} 👋</h2>
                    <p className="card-subtitle">
                      Your personal parking dashboard. Start a new booking or
                      manage your existing reservations.
                    </p>
                  </div>
                </div>
                <div style={{ marginTop: 16, fontSize: 14 }}>
                  <p>
                    Choose what you want to do today. You can always come back
                    to this screen after completing a booking or payment.
                  </p>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 10,
                      marginTop: 18,
                    }}
                  >
                    <button
                      type="button"
                      className="btn-primary"
                      onClick={() => {
                        setView("booking");
                        setStep("select");
                      }}
                    >
                      🚗 Book a new parking slot
                    </button>
                    <button
                      type="button"
                      className="btn-ghost"
                      onClick={() => setView("my-bookings")}
                    >
                      📄 View my bookings
                    </button>
                  </div>
                </div>
              </>
            )}

            {view === "booking" && (
              <>
                {step === "select" && (
                  <>
                    <div className="card-header">
                      <div>
                        <h2 className="card-title">Select your parking slot</h2>
                        <p className="card-subtitle">
                          Choose an available slot, set your time, then
                          continue to see the charges.
                        </p>
                      </div>
                      <button
                        type="button"
                        className="btn-ghost"
                        onClick={() => {
                          resetFlow();
                          setView("home");
                        }}
                      >
                        ← Back to dashboard
                      </button>
                    </div>
                    <SlotGrid
                      selection={selection}
                      setSelection={setSelection}
                      onProceedToCharges={handleProceedToCharges}
                    />
                  </>
                )}

                {step === "charges" && (
                  <ChargesStep
                    selection={selection}
                    quote={quote}
                    onBack={() => setStep("select")}
                    onConfirmCharges={handleConfirmCharges}
                    loading={creatingBooking}
                  />
                )}

                {step === "payment" && booking && (
                  <PaymentStep
                    booking={booking}
                    selection={selection}
                    quote={quote}
                    onBack={() => setStep("charges")}
                    onCancelBooking={handleCancelBookingFromPayment}
                    onSuccess={handlePaymentSuccess}
                  />
                )}
              </>
            )}

            {view === "my-bookings" && (
              <>
                <div className="card-header">
                  <div>
                    <h2 className="card-title">My bookings</h2>
                    <p className="card-subtitle">
                      See all your reservations, payments and refunds in one
                      place.
                    </p>
                  </div>
                  <button
                    type="button"
                    className="btn-ghost"
                    onClick={() => setView("home")}
                  >
                    ← Back to dashboard
                  </button>
                </div>
                <MyBookings />
              </>
            )}
          </section>

          {/* RIGHT SIDE – hero + (extra) MyBookings list */}
          <aside className="card">
            <div className="hero-card">
              <div className="hero-text">
                <div className="hero-title">Smooth parking experience</div>
                <div className="hero-subtitle">
                  Reserve your slot in a few clicks, avoid queues, and park
                  like a VIP every time.
                </div>
              </div>
              <div className="hero-illustration">
                <div className="car-circle">🚗</div>
                <div className="car-shadow" />
              </div>
            </div>

            <div className="legend">
              <span>
                <span className="legend-dot legend-free"></span> Available slot
              </span>
              <span>
                <span className="legend-dot legend-booked"></span> Booked slot
              </span>
            </div>

            <div id="my-bookings-panel" style={{ marginTop: 16 }}>
              <MyBookings />
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
