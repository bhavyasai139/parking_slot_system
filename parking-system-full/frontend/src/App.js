// import React, { useState } from "react";
// import LoginPage from "./pages/LoginPage";
// import RegisterPage from "./pages/RegisterPage";
// import DashboardPage from "./pages/DashboardPage";

// function App() {
//   const [user, setUser] = useState(
//     localStorage.getItem("token") ? { loggedIn: true } : null
//   );
//   const [page, setPage] = useState(
//     localStorage.getItem("token") ? "dashboard" : "login"
//   );

//   const handleLoginSuccess = (userData) => {
//     setUser({ ...userData, loggedIn: true });
//     setPage("dashboard");
//   };

//   const handleRegisterSuccess = (userData) => {
//     setUser({ ...userData, loggedIn: true });
//     setPage("dashboard");
//   };

//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     setUser(null);
//     setPage("login");
//   };

//   if (!user?.loggedIn) {
//     if (page === "register") {
//       return (
//         <RegisterPage
//           onRegisterSuccess={handleRegisterSuccess}
//           goToLogin={() => setPage("login")}
//         />
//       );
//     }
//     return (
//       <LoginPage
//         onLoginSuccess={handleLoginSuccess}
//         goToRegister={() => setPage("register")}
//       />
//     );
//   }

//   return <DashboardPage onLogout={handleLogout} />;
// }

// export default App;
// import React, { useState } from "react";
// import LoginPage from "./pages/LoginPage";
// import RegisterPage from "./pages/RegisterPage";
// import DashboardPage from "./pages/DashboardPage";

// function App() {
//   const storedUser =
//     localStorage.getItem("userInfo") &&
//     JSON.parse(localStorage.getItem("userInfo"));

//   const [user, setUser] = useState(
//     storedUser ? { ...storedUser, loggedIn: true } : null
//   );
//   const [page, setPage] = useState(
//     storedUser ? "dashboard" : "login"
//   );

//   const handleLoginSuccess = (userData) => {
//     localStorage.setItem("token", userData.token);
//     localStorage.setItem(
//       "userInfo",
//       JSON.stringify({
//         _id: userData._id,
//         name: userData.name,
//         email: userData.email,
//         role: userData.role,
//       })
//     );
//     setUser({ ...userData, loggedIn: true });
//     setPage("dashboard");
//   };

//   const handleRegisterSuccess = (userData) => {
//     localStorage.setItem("token", userData.token);
//     localStorage.setItem(
//       "userInfo",
//       JSON.stringify({
//         _id: userData._id,
//         name: userData.name,
//         email: userData.email,
//         role: userData.role,
//       })
//     );
//     setUser({ ...userData, loggedIn: true });
//     setPage("dashboard");
//   };

//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("userInfo");
//     setUser(null);
//     setPage("login");
//   };

//   if (!user?.loggedIn) {
//     if (page === "register") {
//       return (
//         <div className="app-root auth-wrapper">
//           <div className="auth-card">
//             <RegisterPage
//               onRegisterSuccess={handleRegisterSuccess}
//               goToLogin={() => setPage("login")}
//             />
//           </div>
//         </div>
//       );
//     }
//     return (
//       <div className="app-root auth-wrapper">
//         <div className="auth-card">
//           <LoginPage
//             onLoginSuccess={handleLoginSuccess}
//             goToRegister={() => setPage("register")}
//           />
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="app-root">
//       <DashboardPage user={user} onLogout={handleLogout} />
//     </div>
//   );
// }

// export default App;


import React, { useEffect, useState } from "react";
import "./index.css";
import axiosClient from "./api/axiosClient";
import DashboardPage from "./pages/DashboardPage";
import AdminDashboardPage from "./pages/AdminDashboardPage";
import AuthPage from "./pages/AuthPage";

function App() {
  const [user, setUser] = useState(null);
  const [theme, setTheme] = useState("dark");

  // Load saved user + theme on first render
  useEffect(() => {
    const savedUser = localStorage.getItem("ps_user");
    const savedToken = localStorage.getItem("ps_token");
    const savedTheme = localStorage.getItem("ps_theme");

    if (savedUser && savedToken) {
      try {
        const parsed = JSON.parse(savedUser);
        setUser(parsed);
        axiosClient.defaults.headers.common[
          "Authorization"
        ] = `Bearer ${savedToken}`;
      } catch {
        // ignore parse error, clear storage
        localStorage.removeItem("ps_user");
        localStorage.removeItem("ps_token");
      }
    }

    if (savedTheme === "light" || savedTheme === "dark") {
      setTheme(savedTheme);
      document.body.setAttribute("data-theme", savedTheme);
    } else {
      // default to dark
      setTheme("dark");
      document.body.setAttribute("data-theme", "dark");
    }
  }, []);

  // Whenever theme changes, save + apply to body
  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
    localStorage.setItem("ps_theme", theme);
  }, [theme]);

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    localStorage.setItem("ps_user", JSON.stringify(userData));
    localStorage.setItem("ps_token", userData.token);
    axiosClient.defaults.headers.common[
      "Authorization"
    ] = `Bearer ${userData.token}`;
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("ps_user");
    localStorage.removeItem("ps_token");
    delete axiosClient.defaults.headers.common["Authorization"];
  };

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  if (!user) {
    return (
      <div className="app-root">
        <AuthPage onLoginSuccess={handleLoginSuccess} theme={theme} onToggleTheme={handleToggleTheme} />
      </div>
    );
  }

  const sharedProps = {
    user,
    onLogout: handleLogout,
    theme,
    onToggleTheme: handleToggleTheme,
  };

  if (user.isAdmin) {
    return (
      <div className="app-root">
        <AdminDashboardPage {...sharedProps} />
      </div>
    );
  }

  return (
    <div className="app-root">
      <DashboardPage {...sharedProps} />
    </div>
  );
}

export default App;
