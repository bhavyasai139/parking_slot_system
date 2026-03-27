// import React, { useEffect, useState } from "react";
// import axiosClient from "../api/axiosClient";

// const formatDateTime = (dt) => {
//   if (!dt) return "-";
//   const d = new Date(dt);
//   return d.toLocaleString();
// };

// const MyBookings = () => {
//   const [bookings, setBookings] = useState([]);
//   const [loading, setLoading] = useState(false);

//   const loadBookings = async () => {
//     try {
//       setLoading(true);
//       const { data } = await axiosClient.get("/bookings/my");
//       setBookings(data);
//     } catch (err) {
//       console.error(err);
//       alert(err.response?.data?.message || "Failed to load bookings");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     loadBookings();
//   }, []);

//   const handlePay = async (bookingId) => {
//     try {
//       const { data } = await axiosClient.post("/payments/pay", { bookingId });
//       const b = data.booking;
//       alert(
//         `Payment successful. Booking confirmed.\nAmount paid: ${b.totalAmount}`
//       );
//       loadBookings();
//     } catch (err) {
//       console.error(err);
//       alert(err.response?.data?.message || "Payment failed");
//     }
//   };

//   const handleCancel = async (bookingId) => {
//     if (!window.confirm("Are you sure you want to cancel this booking?")) return;
//     try {
//       const { data } = await axiosClient.put(`/bookings/${bookingId}/cancel`);
//       alert(data.message);
//       loadBookings();
//     } catch (err) {
//       console.error(err);
//       alert(err.response?.data?.message || "Cancellation failed");
//     }
//   };

//   return (
//     <div style={{ marginTop: 16 }}>
//       <h3 style={{ marginBottom: 6 }}>My bookings</h3>
//       {loading && <p style={{ fontSize: 13 }}>Loading...</p>}
//       {!loading && bookings.length === 0 && (
//         <p style={{ fontSize: 13, color: "#0a0a0aff" }}>No bookings yet.</p>
//       )}

//       {!loading && bookings.length > 0 && (
//         <div
//           style={{
//             maxHeight: 260,
//             overflowY: "auto",
//             borderRadius: 10,
//             border: "1px solid #e5e7eb",
//             padding: 8,
//             background: "#f9fafb",
//           }}
//         >
//           {bookings.map((b) => {
//             const canPay =
//               b.status === "pending" && b.paymentStatus === "unpaid";
//             const canCancel = b.status !== "cancelled";

//             return (
//               <div
//                 key={b._id}
//                 style={{
//                   padding: 8,
//                   borderBottom: "1px solid #e5e7eb",
//                   fontSize: 12,
//                 }}
//               >
//                 <div>
//                   <strong>{b.slot?.slotNumber || "Slot"}</strong> •{" "}
//                   {formatDateTime(b.startTime)} →{" "}
//                   {formatDateTime(b.endTime)}
//                 </div>
//                 <div>
//                   Status: <strong>{b.status}</strong> | Payment:{" "}
//                   <strong>{b.paymentStatus}</strong>
//                 </div>
//                 <div>
//                   Amount: {b.totalAmount} | Paid: {b.paidAmount} | Refund:{" "}
//                   {b.refundAmount}
//                 </div>
//                 <div style={{ marginTop: 4, display: "flex", gap: 6 }}>
//                   {canPay && (
//                     <button
//                       type="button"
//                       className="btn-primary"
//                       style={{ padding: "4px 10px", fontSize: 11 }}
//                       onClick={() => handlePay(b._id)}
//                     >
//                       Pay now
//                     </button>
//                   )}
//                   {canCancel && (
//                     <button
//                       type="button"
//                       className="btn-ghost"
//                       style={{
//                         padding: "4px 10px",
//                         fontSize: 11,
//                         borderRadius: 999,
//                         borderColor: "#ef4444",
//                         color: "#ef4444",
//                       }}
//                       onClick={() => handleCancel(b._id)}
//                     >
//                       Cancel booking
//                     </button>
//                   )}
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       )}
//     </div>
//   );
// };

// export default MyBookings;

// import React, { useEffect, useState } from "react";
// import axiosClient from "../api/axiosClient";

// const formatDateTime = (dt) => {
//   if (!dt) return "-";
//   const d = new Date(dt);
//   return d.toLocaleString();
// };

// const MyBookings = () => {
//   const [bookings, setBookings] = useState([]);
//   const [loading, setLoading] = useState(false);

//   const loadBookings = async () => {
//     try {
//       setLoading(true);
//       const { data } = await axiosClient.get("/bookings/my");
//       setBookings(data);
//     } catch (err) {
//       console.error(err);
//       alert(err.response?.data?.message || "Failed to load bookings");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     loadBookings();
//   }, []);

//   const handlePay = async (bookingId) => {
//     try {
//       const { data } = await axiosClient.post("/payments/pay", { bookingId });
//       const b = data.booking;
//       alert(
//         `Payment successful. Booking confirmed.\nAmount paid: ${b.totalAmount}`
//       );
//       loadBookings();
//     } catch (err) {
//       console.error(err);
//       alert(err.response?.data?.message || "Payment failed");
//     }
//   };

//   const handleCancel = async (bookingId) => {
//     if (!window.confirm("Are you sure you want to cancel this booking?")) return;
//     try {
//       const { data } = await axiosClient.put(`/bookings/${bookingId}/cancel`);
//       alert(data.message);
//       loadBookings();
//     } catch (err) {
//       console.error(err);
//       alert(err.response?.data?.message || "Cancellation failed");
//     }
//   };

//   return (
//     <div style={{ marginTop: 16 }}>
//       <h3 style={{ marginBottom: 6, color: "#f9fafb" }}>My bookings</h3>

//       {loading && <p style={{ fontSize: 13, color: "#0f172a" }}>Loading...</p>}

//       {!loading && bookings.length === 0 && (
//         <p style={{ fontSize: 13, color: "#0f172a" }}>No bookings yet.</p>
//       )}

//       {!loading && bookings.length > 0 && (
//         <div
//           style={{
//             maxHeight: 260,
//             overflowY: "auto",
//             borderRadius: 10,
//             border: "1px solid #d1d5db",
//             padding: 12,
//             background: "#ffffff",   // WHITE BG
//             color: "#0f172a",        // BLACK TEXT
//           }}
//         >
//           {bookings.map((b) => {
//             const canPay =
//               b.status === "pending" && b.paymentStatus === "unpaid";
//             const canCancel = b.status !== "cancelled";

//             return (
//               <div
//                 key={b._id}
//                 style={{
//                   padding: 8,
//                   borderBottom: "1px solid #e5e7eb",
//                   fontSize: 12,
//                   color: "#0f172a",   // BLACK TEXT
//                 }}
//               >
//                 <div>
//                   <strong>{b.slot?.slotNumber || "Slot"}</strong> •{" "}
//                   {formatDateTime(b.startTime)} →{" "}
//                   {formatDateTime(b.endTime)}
//                 </div>

//                 <div>
//                   Status: <strong>{b.status}</strong> | Payment:{" "}
//                   <strong>{b.paymentStatus}</strong>
//                 </div>

//                 <div>
//                   Amount: {b.totalAmount} | Paid: {b.paidAmount} | Refund:{" "}
//                   {b.refundAmount}
//                 </div>

//                 <div style={{ marginTop: 4, display: "flex", gap: 6 }}>
//                   {canPay && (
//                     <button
//                       type="button"
//                       className="btn-primary"
//                       style={{ padding: "4px 10px", fontSize: 11 }}
//                       onClick={() => handlePay(b._id)}
//                     >
//                       Pay now
//                     </button>
//                   )}

//                   {canCancel && (
//                     <button
//                       type="button"
//                       className="btn-ghost"
//                       style={{
//                         padding: "4px 10px",
//                         fontSize: 11,
//                         borderRadius: 999,
//                         borderColor: "#ef4444",
//                         color: "#ef4444",
//                       }}
//                       onClick={() => handleCancel(b._id)}
//                     >
//                       Cancel booking
//                     </button>
//                   )}
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       )}
//     </div>
//   );
// };

// export default MyBookings;

import React, { useEffect, useState } from "react";
import axiosClient from "../api/axiosClient";

const formatDateTime = (dt) => {
  if (!dt) return "-";
  const d = new Date(dt);
  return d.toLocaleString();
};

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadBookings = async () => {
    try {
      setLoading(true);
      const { data } = await axiosClient.get("/bookings/my");
      setBookings(data);
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to load bookings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const handlePay = async (bookingId) => {
    try {
      const { data } = await axiosClient.post("/payments/pay", { bookingId });
      const b = data.booking;
      alert(
        `Payment successful. Booking confirmed.\nAmount paid: ${b.totalAmount}`
      );
      loadBookings();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Payment failed");
    }
  };

  const handleCancel = async (bookingId) => {
    if (!window.confirm("Are you sure you want to cancel this booking?")) return;
    try {
      const { data } = await axiosClient.put(`/bookings/${bookingId}/cancel`);
      alert(data.message);
      loadBookings();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Cancellation failed");
    }
  };

  return (
    <div style={{ marginTop: 16 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 6,
        }}
      >
        <h3 style={{ margin: 0, color: "#f9fafb" }}>My bookings</h3>
        <button
          type="button"
          className="btn-ghost"
          style={{ fontSize: 11, padding: "4px 10px" }}
          onClick={loadBookings}
          disabled={loading}
        >
          ⟳ Refresh
        </button>
      </div>

      {loading && <p style={{ fontSize: 13, color: "#0f172a" }}>Loading...</p>}
      {!loading && bookings.length === 0 && (
        <p style={{ fontSize: 13, color: "#0f172a" }}>No bookings yet.</p>
      )}

      {!loading && bookings.length > 0 && (
        <div
          style={{
            maxHeight: 260,
            overflowY: "auto",
            borderRadius: 10,
            border: "1px solid #d1d5db",
            padding: 12,
            background: "#ffffff",
            color: "#0f172a",
          }}
        >
          {bookings.map((b) => {
            const canPay =
              b.status === "pending" && b.paymentStatus === "unpaid";
            const canCancel = b.status !== "cancelled";

            return (
              <div
                key={b._id}
                style={{
                  padding: 8,
                  borderBottom: "1px solid #e5e7eb",
                  fontSize: 12,
                  color: "#0f172a",
                }}
              >
                <div>
                  <strong>{b.slot?.slotNumber || "Slot"}</strong> •{" "}
                  {formatDateTime(b.startTime)} →{" "}
                  {formatDateTime(b.endTime)}
                </div>
                <div>
                  Status: <strong>{b.status}</strong> | Payment:{" "}
                  <strong>{b.paymentStatus}</strong>
                </div>
                <div>
                  Amount: {b.totalAmount} | Paid: {b.paidAmount} | Refund:{" "}
                  {b.refundAmount}
                </div>
                <div style={{ marginTop: 4, display: "flex", gap: 6 }}>
                  {canPay && (
                    <button
                      type="button"
                      className="btn-primary"
                      style={{ padding: "4px 10px", fontSize: 11 }}
                      onClick={() => handlePay(b._id)}
                    >
                      Pay now
                    </button>
                  )}
                  {canCancel && (
                    <button
                      type="button"
                      className="btn-ghost"
                      style={{
                        padding: "4px 10px",
                        fontSize: 11,
                        borderRadius: 999,
                        borderColor: "#ef4444",
                        color: "#ef4444",
                      }}
                      onClick={() => handleCancel(b._id)}
                    >
                      Cancel booking
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MyBookings;
