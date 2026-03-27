// import React from "react";
// import RegisterForm from "../components/RegisterForm";

// const RegisterPage = ({ onRegisterSuccess, goToLogin }) => {
//   return (
//     <div>
//       <h1>Register</h1>
//       <RegisterForm onRegisterSuccess={onRegisterSuccess} />
//       <p>
//         Already have an account?{" "}
//         <button onClick={goToLogin}>Login</button>
//       </p>
//     </div>
//   );
// };

// export default RegisterPage;
import React from "react";
import RegisterForm from "../components/RegisterForm";

const RegisterPage = ({ onRegisterSuccess, goToLogin }) => {
  return (
    <>
      <h1 className="auth-title">Create your account 🚗</h1>
      <p className="auth-subtitle">
        Sign up to start booking parking slots without any hassle.
      </p>
      <RegisterForm onRegisterSuccess={onRegisterSuccess} />
      <p className="auth-footer-text">
        Already have an account?{" "}
        <button className="btn-link" type="button" onClick={goToLogin}>
          Login here
        </button>
      </p>
    </>
  );
};

export default RegisterPage;
