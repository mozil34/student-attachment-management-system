import React, { useState } from "react";

export default function AuthPage({
  message,
  busy,
  onLogin,
  onRegister,
  onForgotPassword,
  onBackToHome,
}) {
  const [showRegister, setShowRegister] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);

  const [login, setLogin] = useState({
    email: "",
    password: "",
  });

  const [resetEmail, setResetEmail] = useState("");
  const [resetLink, setResetLink] = useState("");
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);

  const [register, setRegister] = useState({
    full_name: "",
    email: "",
    password: "",
    student_number: "",
    course: "",
    phone: "",
  });

  const update = (setter, form, key, value) =>
    setter({ ...form, [key]: value });

  async function submitRegistration(event) {
    const succeeded = await onRegister(event, register);

    if (succeeded) {
      setShowRegister(false);
      setLogin({ email: register.email, password: "" });
    }
  }

  async function submitForgotPassword(event) {
    event.preventDefault();
    if (!onForgotPassword) return;

    const result = await onForgotPassword(resetEmail);

    if (result?.resetUrl) {
      setResetLink(result.resetUrl);
    }
  }

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div className="brand-mark auth-brand">KCA</div>

        <p className="auth-kicker">KCA UNIVERSITY · DIPLOMA IT PROJECT</p>

        <h1>Student Attachment Portal</h1>

        <p className="muted">Placement, supervision and progress monitoring</p>

        {message && <div className="notice">{message}</div>}

        {showForgotPassword ? (
          <form onSubmit={submitForgotPassword}>
            <h3>Forgot your password?</h3>

            <p className="muted">
              Enter your registered email address to request a password reset.
            </p>

            <label>
              Email
              <input
                type="email"
                required
                autoComplete="email"
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
              />
            </label>

            <button disabled={busy}>
              {busy ? "Please wait…" : "Request password reset"}
            </button>

            {resetLink && (
              <div className="notice">
                <p>Development reset link (valid for 15 minutes):</p>
                <a href={resetLink}>Open password reset page</a>
              </div>
            )}
            <p className="switch">
              Remember your password?{" "}
              <a
                href="#login"
                onClick={(e) => {
                  e.preventDefault();
                  setShowForgotPassword(false);
                }}
              >
                Log in
              </a>
            </p>
          </form>
        ) : showRegister ? (
          <form onSubmit={submitRegistration}>
            <label>
              Full name
              <input
                required
                value={register.full_name}
                onChange={(e) =>
                  update(setRegister, register, "full_name", e.target.value)
                }
              />
            </label>

            <label>
              Email
              <input
                type="email"
                required
                autoComplete="email"
                value={register.email}
                onChange={(e) =>
                  update(setRegister, register, "email", e.target.value)
                }
              />
            </label>

            <label>
              Password (minimum 8 characters)
              
<div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
  <input
    type={showRegisterPassword ? "text" : "password"}
    required
    minLength = {8}
    value={register.password}
    autoComplete="new-password"
    onChange={(e) =>
      update(setRegister, register, "password", e.target.value)
    }
    style={{ flex: 1, minWidth: 0 }}
  />
  <button
    type="button"
    onClick={() => setShowRegisterPassword((previous) => !previous)}
    aria-label={showRegisterPassword ? "Hide password" : "Show password"}
    title={showRegisterPassword ? "Hide password" : "Show password"}
    style={{ width: "48px", flexShrink: 0 }}
  >
    {showRegisterPassword ? "🙈" : "👁️"}
  </button>
</div>

            </label>

            <label>
              Student number (optional)
              <input
                value={register.student_number}
                onChange={(e) =>
                  update(
                    setRegister,
                    register,
                    "student_number",
                    e.target.value,
                  )
                }
              />
            </label>

            <label>
              Course/programme (optional)
              <input
                value={register.course}
                onChange={(e) =>
                  update(setRegister, register, "course", e.target.value)
                }
              />
            </label>

            <label>
              Phone (optional)
              <input
                value={register.phone}
                onChange={(e) =>
                  update(setRegister, register, "phone", e.target.value)
                }
              />
            </label>

            <button disabled={busy}>
              {busy ? "Please wait…" : "Register"}
            </button>

            <p className="switch">
              Already registered?{" "}
              <a
                href="#login"
                onClick={(e) => {
                  e.preventDefault();
                  setShowRegister(false);
                }}
              >
                Log in
              </a>
            </p>
          </form>
        ) : (
          <form onSubmit={(e) => onLogin(e, login)}>
            <label>
              Email
              <input
                type="email"
                required
                autoComplete="username"
                value={login.email}
                onChange={(e) =>
                  update(setLogin, login, "email", e.target.value)
                }
              />
            </label>

            <label>
              Password
              <div
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                <input
                  type={showLoginPassword ? "text" : "password"}
                  value={login.password}
                  autoComplete="current-password"
                  onChange={(e) =>
                    update(setLogin, login, "password", e.target.value)
                  }
                  style={{ flex: 1, minWidth: 0 }}
                />
                <button
                  type="button"
                  onClick={() => setShowLoginPassword((previous) => !previous)}
                  aria-label={
                    showLoginPassword ? "Hide password" : "Show password"
                  }
                  title={showLoginPassword ? "Hide password" : "Show password"}
                  style={{ width: "48px", flexShrink: 0 }}
                >
                  {showLoginPassword ? "🙈" : "👁️"}
                </button>
              </div>
            </label>

            <p className="switch" style={{ textAlign: "right" }}>
              <a
                href="#forgot-password"
                onClick={(e) => {
                  e.preventDefault();
                  setResetEmail(login.email);
                  setShowForgotPassword(true);
                }}
              >
                Forgot password?
              </a>
            </p>

            <button disabled={busy}>{busy ? "Please wait…" : "Log in"}</button>

            <p className="switch">
              New student?{" "}
              <a
                href="#register"
                onClick={(e) => {
                  e.preventDefault();
                  setShowRegister(true);
                }}
              >
                Create an account
              </a>
            </p>
          </form>
        )}

{onBackToHome && (
  <p className="switch">
    <a
      href="#home"
      onClick={(event) => {
        event.preventDefault();
        onBackToHome();
      }}
    >
      ← Back to Home
    </a>
  </p>
)}

        <p className="footnote">
          Academic project prototype · Not an official university service
        </p>
      </div>
    </div>
  );
}
