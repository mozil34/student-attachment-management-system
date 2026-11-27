import React from "react";
export default function Notice({ message, onClose }) {
  if (!message) return null;
  return (
    <div className="notice message" role="status">
      {message}
      <button aria-label="Dismiss message" onClick={onClose}>
        ×
      </button>
    </div>
  );
}
