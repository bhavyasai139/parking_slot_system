// src/pages/AdminDashboardPage.js
// import React, { useEffect, useState } from "react";
// import axiosClient from "../api/axiosClient";

// const formatDateTime = (dt) => {
//   if (!dt) return "-";
//   const d = new Date(dt);
//   return d.toLocaleString();
// };

// const AdminDashboardPage = ({ user, onLogout }) => {
//   const [bookings, setBookings] = useState([]);
//   const [loading, setLoading] = useState(false);

//   const loadAllBookings = async () => {
//     try {
//       setLoading(true);
//       const { data } = await axiosClient.get("/bookings/all");
//       setBookings(data);
//     } catch (err) {
//       console.error(err);
//       alert(err.response?.data?.message || "Failed to load bookings");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     loadAllBookings();
//   }, []);

//   const handleNoShowCancel = async (bookingId) => {
//     if (
//       !window.confirm(
//         "Mark this booking as NO-SHOW and cancel without refund?"
//       )
//     )
//       return;

//     try {
//       const { data } = await axiosClient.put(
//         `/bookings/${bookingId}/admin-no-show`
//       );
//       alert(data.message);
//       loadAllBookings();
//     } catch (err) {
//       console.error(err);
//       alert(err.response?.data?.message || "Failed to cancel booking");
//     }
//   };

//   const isNoShowEligible = (booking) => {
//     if (booking.status === "cancelled") return false;
//     const now = new Date();
//     const start = new Date(booking.startTime);
//     const oneHourAfterStart = new Date(start.getTime() + 60 * 60 * 1000);
//     return now > oneHourAfterStart;
//   };

//   return (
//     <div className="dashboard-layout">
//       <header className="dashboard-nav">
//         <div className="dashboard-nav-left">
//           <div className="brand-pill">A</div>
//           <div className="brand-text">
//             <span className="brand-title">ParkSmart Admin</span>
//             <span className="brand-subtitle">Control panel</span>
//           </div>
//         </div>
//         <div className="dashboard-nav-right">
//           <div className="user-chip">
//             Admin: <strong>{user?.name || "Admin"}</strong>
//           </div>
//           <button className="btn-ghost" type="button" onClick={onLogout}>
//             Logout
//           </button>
//         </div>
//       </header>

//       <main className="dashboard-main">
//         <div className="dashboard-grid" style={{ maxWidth: 1200 }}>
//           <section className="card" style={{ gridColumn: "1 / span 2" }}>
//             <div
//               className="card-header"
//               style={{ alignItems: "center", marginBottom: 12 }}
//             >
//               <div>
//                 <h2 className="card-title">All customer bookings</h2>
//                 <p className="card-subtitle">
//                   View every booking with customer name, slot and timings. Mark
//                   a booking as no-show if the customer has not arrived even
//                   after one hour from start time. No refund will be issued for
//                   no-show cancellations.
//                 </p>
//               </div>
//               <button
//                 type="button"
//                 className="btn-ghost"
//                 onClick={loadAllBookings}
//                 disabled={loading}
//               >
//                 ⟳ Refresh
//               </button>
//             </div>

//             {loading && <p style={{ fontSize: 13 }}>Loading bookings...</p>}

//             {!loading && bookings.length === 0 && (
//               <p style={{ fontSize: 13, color: "#9ca3af" }}>
//                 No bookings in the system yet.
//               </p>
//             )}

//             {!loading && bookings.length > 0 && (
//               <div
//                 style={{
//                   maxHeight: 420,
//                   overflowY: "auto",
//                   borderRadius: 12,
//                   border: "1px solid #1f2937",
//                   background: "rgba(15, 23, 42, 0.85)",
//                 }}
//               >
//                 <table
//                   style={{
//                     width: "100%",
//                     borderCollapse: "collapse",
//                     fontSize: 12,
//                   }}
//                 >
//                   <thead>
//                     <tr
//                       style={{
//                         background: "rgba(15,23,42,0.9)",
//                         color: "#e5e7eb",
//                       }}
//                     >
//                       <th style={{ padding: 8, textAlign: "left" }}>Customer</th>
//                       <th style={{ padding: 8, textAlign: "left" }}>Slot</th>
//                       <th style={{ padding: 8, textAlign: "left" }}>Time</th>
//                       <th style={{ padding: 8, textAlign: "left" }}>Status</th>
//                       <th style={{ padding: 8, textAlign: "left" }}>
//                         Payment
//                       </th>
//                       <th style={{ padding: 8, textAlign: "left" }}>Amount</th>
//                       <th style={{ padding: 8, textAlign: "left" }}>
//                         Actions
//                       </th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {bookings.map((b) => {
//                       const eligibleNoShow = isNoShowEligible(b);
//                       return (
//                         <tr key={b._id} style={{ color: "#e5e7eb" }}>
//                           <td style={{ padding: 8, borderTop: "1px solid #1f2937" }}>
//                             <div style={{ fontWeight: 600 }}>
//                               {b.user?.name || "Unknown"}
//                             </div>
//                             <div style={{ fontSize: 11, color: "#9ca3af" }}>
//                               {b.user?.email}
//                             </div>
//                           </td>
//                           <td style={{ padding: 8, borderTop: "1px solid #1f2937" }}>
//                             {b.slot?.slotNumber || "-"}
//                           </td>
//                           <td style={{ padding: 8, borderTop: "1px solid #1f2937" }}>
//                             {formatDateTime(b.startTime)} <br />→{" "}
//                             {formatDateTime(b.endTime)}
//                           </td>
//                           <td style={{ padding: 8, borderTop: "1px solid #1f2937" }}>
//                             {b.status}
//                           </td>
//                           <td style={{ padding: 8, borderTop: "1px solid #1f2937" }}>
//                             {b.paymentStatus}
//                           </td>
//                           <td style={{ padding: 8, borderTop: "1px solid #1f2937" }}>
//                             {b.totalAmount} / Paid: {b.paidAmount} / Refund:{" "}
//                             {b.refundAmount}
//                           </td>
//                           <td style={{ padding: 8, borderTop: "1px solid #1f2937" }}>
//                             {eligibleNoShow && (
//                               <button
//                                 type="button"
//                                 className="btn-ghost"
//                                 style={{
//                                   padding: "4px 10px",
//                                   fontSize: 11,
//                                   borderRadius: 999,
//                                   borderColor: "#f97316",
//                                   color: "#fed7aa",
//                                   background:
//                                     "linear-gradient(to right,#7c2d12,#9a3412)",
//                                 }}
//                                 onClick={() => handleNoShowCancel(b._id)}
//                               >
//                                 Mark as no-show
//                               </button>
//                             )}
//                             {!eligibleNoShow && (
//                               <span
//                                 style={{
//                                   fontSize: 11,
//                                   color: "#9ca3af",
//                                   display: "inline-block",
//                                   maxWidth: 140,
//                                 }}
//                               >
//                                 No-show allowed only 1h after start time.
//                               </span>
//                             )}
//                           </td>
//                         </tr>
//                       );
//                     })}
//                   </tbody>
//                 </table>
//               </div>
//             )}
//           </section>
//         </div>
//       </main>
//     </div>
//   );
// };

// export default AdminDashboardPage;


import React, { useEffect, useState } from "react";
import axios from "axios";

const formatDateTime = (dt) => {
  if (!dt) return "-";
  const d = new Date(dt);
  return d.toLocaleString();
};

const AdminDashboardPage = ({ user, onLogout, theme, onToggleTheme }) => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadAllBookings = async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("ps_token");
      if (!token) {
        alert("No token found, please login again.");
        setLoading(false);
        return;
      }

      // DIRECT call to backend with full URL + token
      const { data } = await axios.get(
        "http://localhost:5000/api/bookings/all",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("Admin bookings fetched:", data);
      setBookings(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error loading admin bookings:", err);
      alert(
        err.response?.data?.message ||
          `Failed to load bookings (status: ${err.response?.status || "?"})`
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAllBookings();
  }, []);

  const handleNoShowCancel = async (bookingId) => {
    if (
      !window.confirm(
        "Mark this booking as NO-SHOW and cancel without refund?"
      )
    ) {
      return;
    }

    try {
      const token = localStorage.getItem("ps_token");
      const { data } = await axios.put(
        `http://localhost:5000/api/bookings/${bookingId}/admin-no-show`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      alert(data.message);
      loadAllBookings();
    } catch (err) {
      console.error("Error cancelling as no-show:", err);
      alert(err.response?.data?.message || "Failed to cancel booking");
    }
  };

  const isNoShowEligible = (booking) => {
    if (booking.status === "cancelled") return false;
    const now = new Date();
    const start = new Date(booking.startTime);
    const oneHourAfterStart = new Date(start.getTime() + 60 * 60 * 1000);
    return now > oneHourAfterStart;
  };

  const bookingCount = bookings.length;

  return (
    <div className="dashboard-layout">
      <header className="dashboard-nav">
        <div className="dashboard-nav-left">
          <div className="brand-pill">A</div>
          <div className="brand-text">
            <span className="brand-title">ParkSmart Admin</span>
            <span className="brand-subtitle">Control panel</span>
          </div>
        </div>
        <div className="dashboard-nav-right">
          <div className="user-chip">
            Admin: <strong>{user?.name || "Admin"}</strong>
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
        <div className="dashboard-grid" style={{ maxWidth: 1200 }}>
          <section className="card" style={{ gridColumn: "1 / span 2" }}>
            <div
              className="card-header"
              style={{ alignItems: "center", marginBottom: 12 }}
            >
              <div>
                <h2 className="card-title">
                  All customer bookings{" "}
                  {bookingCount > 0 && (
                    <span style={{ fontSize: 14, color: "#9ca3af" }}>
                      (Total: {bookingCount})
                    </span>
                  )}
                </h2>
                <p className="card-subtitle">
                  View every booking with customer name, slot and timings. Mark
                  a booking as no-show if the customer has not arrived even
                  after one hour from the start time. No refund will be
                  provided for no-show cancellations.
                </p>
              </div>
              <button
                type="button"
                className="btn-ghost"
                onClick={loadAllBookings}
                disabled={loading}
              >
                ⟳ Refresh
              </button>
            </div>

            {loading && (
              <p style={{ fontSize: 13, color: "#e5e7eb" }}>
                Loading bookings...
              </p>
            )}

            {!loading && bookings.length === 0 && (
              <p style={{ fontSize: 13, color: "#9ca3af" }}>
                No bookings in the system yet.
              </p>
            )}

            {!loading && bookings.length > 0 && (
              <div
                style={{
                  maxHeight: 420,
                  overflowY: "auto",
                  borderRadius: 12,
                  border: "1px solid #1f2937",
                  background: "rgba(15, 23, 42, 0.85)",
                }}
              >
                <table
                  style={{
                    width: "100%",
                    borderCollapse: "collapse",
                    fontSize: 12,
                  }}
                >
                  <thead>
                    <tr
                      style={{
                        background: "rgba(15,23,42,0.9)",
                        color: "#e5e7eb",
                      }}
                    >
                      <th style={{ padding: 8, textAlign: "left" }}>Customer</th>
                      <th style={{ padding: 8, textAlign: "left" }}>Slot</th>
                      <th style={{ padding: 8, textAlign: "left" }}>Time</th>
                      <th style={{ padding: 8, textAlign: "left" }}>Status</th>
                      <th style={{ padding: 8, textAlign: "left" }}>Payment</th>
                      <th style={{ padding: 8, textAlign: "left" }}>Amount</th>
                      <th style={{ padding: 8, textAlign: "left" }}>
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.map((b) => {
                      const eligibleNoShow = isNoShowEligible(b);
                      return (
                        <tr key={b._id} style={{ color: "#e5e7eb" }}>
                          <td
                            style={{
                              padding: 8,
                              borderTop: "1px solid #1f2937",
                            }}
                          >
                            <div style={{ fontWeight: 600 }}>
                              {b.user?.name || "Unknown"}
                            </div>
                            <div style={{ fontSize: 11, color: "#9ca3af" }}>
                              {b.user?.email}
                            </div>
                          </td>
                          <td
                            style={{
                              padding: 8,
                              borderTop: "1px solid #1f2937",
                            }}
                          >
                            {b.slot?.slotNumber || "-"}
                          </td>
                          <td
                            style={{
                              padding: 8,
                              borderTop: "1px solid #1f2937",
                            }}
                          >
                            {formatDateTime(b.startTime)} <br />→{" "}
                            {formatDateTime(b.endTime)}
                          </td>
                          <td
                            style={{
                              padding: 8,
                              borderTop: "1px solid #1f2937",
                            }}
                          >
                            {b.status}
                          </td>
                          <td
                            style={{
                              padding: 8,
                              borderTop: "1px solid #1f2937",
                            }}
                          >
                            {b.paymentStatus}
                          </td>
                          <td
                            style={{
                              padding: 8,
                              borderTop: "1px solid #1f2937",
                            }}
                          >
                            {b.totalAmount} / Paid: {b.paidAmount} / Refund:{" "}
                            {b.refundAmount}
                          </td>
                          <td
                            style={{
                              padding: 8,
                              borderTop: "1px solid #1f2937",
                            }}
                          >
                            {eligibleNoShow ? (
                              <button
                                type="button"
                                className="btn-ghost"
                                style={{
                                  padding: "4px 10px",
                                  fontSize: 11,
                                  borderRadius: 999,
                                  borderColor: "#f97316",
                                  color: "#fed7aa",
                                  background:
                                    "linear-gradient(to right,#7c2d12,#9a3412)",
                                }}
                                onClick={() => handleNoShowCancel(b._id)}
                              >
                                Mark as no-show
                              </button>
                            ) : (
                              <span
                                style={{
                                  fontSize: 11,
                                  color: "#9ca3af",
                                  display: "inline-block",
                                  maxWidth: 160,
                                }}
                              >
                                No-show allowed only 1h after start time.
                              </span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboardPage;
