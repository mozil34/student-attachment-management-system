import React from "react";

const ADMIN_ROLES = ["admin", "coordinator", "supervisor"];

const STUDENT_NAV_ITEMS = [
  ["dashboard", "My Dashboard"],
  ["opportunities", "Find Opportunities"],
  ["applications", "My Applications"],
  ["placements", "My Placement"],
  ["progress", "Weekly Progress Reports"],
];

const ADMIN_NAV_ITEMS = [
  ["dashboard", "Dashboard"],
  ["opportunities", "Opportunities"],
  ["applications", "Applications"],
  ["placements", "Placements"],
  ["progress", "Progress Reports"],
  ["organizations", "Organizations"],
];

export default function Sidebar({ user, page, onNavigate, onLogout }) {
  const isPrivileged = ADMIN_ROLES.includes(user?.role);
  const navItems = isPrivileged ? ADMIN_NAV_ITEMS : STUDENT_NAV_ITEMS;

  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="brand-mark small">KCA</span>
        <span>
          KCA University
          <br />
          Attachment Portal
        </span>
      </div>

      <div className="nav-label">
        {isPrivileged ? "ADMIN WORKSPACE" : "STUDENT WORKSPACE"}
      </div>

      {navItems.map(([id, label]) => (
        <button
          key={id}
          className={`nav-btn ${page === id ? "active" : ""}`}
          onClick={() => onNavigate(id)}
        >
          {label}
        </button>
      ))}

      {user?.role === "admin" && (
        <>
          <div className="nav-label">ADMINISTRATION</div>
          <button
            className={`nav-btn ${page === "organizations" ? "active" : ""}`}
            onClick={() => onNavigate("organizations")}
          >
            Manage Organizations
          </button>
          <button
            className={`nav-btn ${page === "users" ? "active" : ""}`}
            onClick={() => onNavigate("users")}
          >
            Manage Users
          </button>
        </>
      )}

      <div className="side-bottom">
        <div className="avatar">
          {user?.full_name?.slice(0, 1).toUpperCase()}
        </div>

        <div className="user-small">
          <b>{user?.full_name}</b>
          <span>{user?.role?.replaceAll("_", " ")}</span>
        </div>

        <button className="logout" onClick={onLogout}>
          Log out
        </button>
      </div>
    </aside>
  );
}

export const NAV_ITEMS_FOR_HEADER = [
  ["dashboard", "Dashboard"],
  ["opportunities", "Opportunities"],
  ["applications", "Applications"],
  ["placements", "Placements"],
  ["progress", "Progress Reports"],
  ["organizations", "Organizations"],
  ["users", "Users"],
];