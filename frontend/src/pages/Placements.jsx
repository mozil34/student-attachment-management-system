import React from "react";
import EmptyState from "../components/EmptyState.jsx";
export default function Placements({ placements }) {
  return (
    <div className="panel">
      <h3>Student placements</h3>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Student</th>
              <th>Organization</th>
              <th>Academic supervisor</th>
              <th>Dates</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {placements.map((p) => (
              <tr key={p.id}>
                <td>
                  {p.student_name}
                  <small>{p.student_number || p.student_email}</small>
                </td>
                <td>{p.organization_name}</td>
                <td>{p.academic_supervisor || "Not assigned"}</td>
                <td>
                  {p.start_date || "—"} to {p.end_date || "—"}
                </td>
                <td>
                  <span className={`status ${p.status}`}>{p.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!placements.length && (
          <EmptyState text="No placements found yet. Accepted applications create placements." />
        )}
      </div>
    </div>
  );
}
