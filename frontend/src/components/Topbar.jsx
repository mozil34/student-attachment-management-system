import React from "react";
export default function Topbar({ title, user }) {
  return (
    <header className="topbar">
      <div>
        <div className="eyebrow">
          KCA UNIVERSITY · STUDENT INDUSTRIAL ATTACHMENT
        </div>
        <h2>{title}</h2>
      </div>
      <div className="top-user">
        {user.full_name}
        <span>{user.role.replaceAll("_", " ")}</span>
      </div>
    </header>
  );
}
