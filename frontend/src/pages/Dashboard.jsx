
import React from "react";
import OpportunityTable from "../components/OpportunityTable.jsx";

export default function Dashboard({
  user,
  dashboard,
  opportunities = [],
  onNavigate,
  onApply,
}) {
  const isStudent = user?.role === "student";

  const stats = isStudent
    ? [
        [
          "Open opportunities",
          dashboard?.open_opportunities ?? opportunities.length,
        ],
      ]
    : [
        ["Open opportunities", dashboard?.open_opportunities ?? "—"],
        ["Applications", dashboard?.applications ?? "—"],
        ["Active placements", dashboard?.active_placements ?? "—"],
        ["Organizations", dashboard?.organizations ?? "—"],
      ];

  const firstName = user?.full_name?.split(" ")[0] ?? "User";

  return (
    <>
      <div className="welcome">
        <div>
          <h3>Hello, {firstName} 👋</h3>
          <p>
            {isStudent
              ? "Welcome to your attachment portal. Find opportunities and track your attachment journey."
              : "Here is an overview of attachment activity."}
          </p>
        </div>

        <span className="pill">
          {(user?.role ?? "user").replaceAll("_", " ")}
        </span>
      </div>

      <div className="stats">
        {stats.map(([label, value]) => (
          <div className="stat" key={label}>
            <span>{label}</span>
            <strong>{value}</strong>
          </div>
        ))}
      </div>

      {isStudent && (
        <div className="panel">
          <div className="panel-head">
            <div>
              <h3>My attachment activities</h3>
              <p>Choose what you would like to do next.</p>
            </div>
          </div>

          <div className="quick-actions">
            <button
              className="secondary"
              onClick={() => onNavigate("opportunities")}
            >
              Find opportunities
            </button>

            <button
              className="secondary"
              onClick={() => onNavigate("applications")}
            >
              My applications
            </button>

            <button
              className="secondary"
              onClick={() => onNavigate("placements")}
            >
              My placement
            </button>

            <button
              className="secondary"
              onClick={() => onNavigate("progress")}
            >
              Weekly progress reports
            </button>
          </div>
        </div>
      )}

      <div className="panel">
        <div className="panel-head">
          <div>
            <h3>
              {isStudent ? "Latest opportunities" : "Recent opportunities"}
            </h3>
            <p>Attachment positions currently listed</p>
          </div>

          <button
            className="secondary"
            onClick={() => onNavigate("opportunities")}
          >
            View all
          </button>
        </div>

        <OpportunityTable
          rows={opportunities.slice(0, 5)}
          role={user?.role}
          onApply={onApply}
        />
      </div>
    </>
  );
}
