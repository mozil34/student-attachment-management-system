import React from "react";
import EmptyState from "./EmptyState.jsx";

export default function OpportunityTable({ rows = [], role, onApply }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Opportunity</th>
            <th>Organization</th>
            <th>Field</th>
            <th>Deadline</th>
            <th>Status</th>
            {role === "student" && <th>Action</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((item) => (
            <tr key={item.id}>
              <td>
                <b>{item.title}</b>
                <small>{item.description || "No description provided"}</small>
              </td>
              <td>{item.organization_name}</td>
              <td>{item.field_of_study || "—"}</td>
              <td>{item.deadline || "—"}</td>
              <td>
                <span className={`status ${item.status}`}>{item.status}</span>
              </td>
              {role === "student" && (
                <td>
                  <button
                    className="small-btn"
                    disabled={item.status !== "open"}
                    onClick={() => onApply(item.id)}
                  >
                    Apply
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
      {!rows.length && <EmptyState text="No opportunities available." />}
    </div>
  );
}
