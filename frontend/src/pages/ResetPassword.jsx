
import React, { useState } from "react";
import { apiRequest } from "../services/api.js";

export default function ResetPassword() {
  const params = new URLSearchParams(window.location.search);

  const email = params.get("email") || "";
  const token = params.get("token") || "";

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [success, setSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");

    if (!email || !token) {
      setMessage("The reset link is incomplete. Please request a new one.");
      return;
    }

    if (password.length < 8) {
      setMessage("Your password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("The passwords do not match.");
      return;
    }

    try {
      setBusy(true);

      const result = await apiRequest(
        "/auth/reset-password",
        {
          method: "POST",
          body: JSON.stringify({ email, token, password }),
        },
        null,
      );

      setMessage(result.message || "Password reset successful.");
      setSuccess(true);
    } catch (error) {
      setMessage(error.message || "Unable to reset your password.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div className="brand-mark auth-brand">KCA</div>
        <p className="auth-kicker">KCA UNIVERSITY · DIPLOMA IT PROJECT</p>

        <h1>Reset Password</h1>
        <p className="muted">
          Enter a new password for your Student Attachment Portal account.
        </p>

        {message && <div className="notice">{message}</div>}

        {!success && (
          <form onSubmit={handleSubmit}>
            <label>
              New password
             
<div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
  <input
    type={showPassword ? "text" : "password"}
    required
    minLength={8}
    autoComplete="new-password"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    style={{ flex: 1, minWidth: 0 }}
  />
  <button
    type="button"
    onClick={() => setShowPassword((previous) => !previous)}
    aria-label={showPassword ? "Hide password" : "Show password"}
    title={showPassword ? "Hide password" : "Show password"}
    style={{ width: "48px", flexShrink: 0 }}
  >
    {showPassword ? "🙈" : "👁️"}
  </button>
</div>

            </label>

            <label>
              Confirm new password
             
<div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
  <input
    type={showConfirmPassword ? "text" : "password"}
    required
    minLength={8}
    autoComplete="new-password"
    value={confirmPassword}
    onChange={(e) => setConfirmPassword(e.target.value)}
    style={{ flex: 1, minWidth: 0 }}
  />
  <button
    type="button"
    onClick={() => setShowConfirmPassword((previous) => !previous)}
    aria-label={showConfirmPassword ? "Hide password" : "Show password"}
    title={showConfirmPassword ? "Hide password" : "Show password"}
    style={{ width: "48px", flexShrink: 0 }}
  >
    {showConfirmPassword ? "🙈" : "👁️"}
  </button>
</div>

            </label>

            <button type="submit" disabled={busy}>
              {busy ? "Please wait..." : "Save new password"}
            </button>
          </form>
        )}

        <p className="switch">
          <a href="/">Return to login</a>
        </p>

        <p className="footnote">
          Academic project prototype · Not an official university service
        </p>
      </div>
    </div>
  );
}
