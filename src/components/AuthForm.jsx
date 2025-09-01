import React from "react";

function AuthForm({ type }) {
  return (
    <form className="auth-form">
      <h2>{type === "login" ? "Login" : "Signup"}</h2>
      <input type="email" placeholder="Email" required />
      <input type="password" placeholder="Password" required />
      <button type="submit">{type === "login" ? "Login" : "Signup"}</button>
    </form>
  );
}

export default AuthForm;
