// import React from "react";
// import LoginForm from "../components/LoginForm";

// const LoginPage = ({ onLoginSuccess, goToRegister }) => {
//   return (
//     <div>
//       <h1>Login</h1>
//       <LoginForm onLoginSuccess={onLoginSuccess} />
//       <p>
//         Don't have an account?{" "}
//         <button onClick={goToRegister}>Register</button>
//       </p>
//     </div>
//   );
// };

// export default LoginPage;
import React from "react";
import LoginForm from "../components/LoginForm";

const LoginPage = ({ onLoginSuccess, goToRegister }) => {
  return (
    <>
      <h1 className="auth-title">Welcome back 👋</h1>
      <p className="auth-subtitle">
        Login to reserve your parking slot quickly and securely.
      </p>
      <LoginForm onLoginSuccess={onLoginSuccess} />
      <p className="auth-footer-text">
        Don&apos;t have an account?{" "}
        <button className="btn-link" type="button" onClick={goToRegister}>
          Create one
        </button>
      </p>
    </>
  );
};

export default LoginPage;
