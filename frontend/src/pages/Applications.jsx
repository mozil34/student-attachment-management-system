import React from "react";
import EmptyState from "../components/EmptyState.jsx";
export default function Applications({
  user,
  applications,
  onUpdateApplication,
}) {
  const canDecide = ["admin", "coordinator"].includes(user.role);
  return (
    <div className="panel">
      <div className="panel-head">
        <div>
          <h3>Applications</h3>
          <p>Track student applications and decisions.</p>
        </div>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Student</th>
              <th>Opportunity</th>
              <th>Organization</th>
              <th>Date</th>
              <th>Status</th>
              {canDecide && <th>Decision</th>}
            </tr>
          </thead>
          <tbody>
            {applications.map((a) => (
              <tr key={a.id}>
                <td>
                  {a.student_name}
                  <small>{a.student_number || a.student_email}</small>
                </td>
                <td>{a.opportunity_title}</td>
                <td>{a.organization_name}</td>
                <td>{String(a.applied_at).slice(0, 10)}</td>
                <td>
                  <span className={`status ${a.status}`}>{a.status}</span>
                </td>
                {canDecide && (
                  <td>
                    <select
                      aria-label={`Decision for ${a.student_name}`}
                      value={a.status}
                      onChange={(e) =>
                        onUpdateApplication(a.id, e.target.value)
                      }
                    >
                      <option value="pending">Pending</option>
                      <option value="shortlisted">Shortlist</option>
                      <option value="accepted">Accept</option>
                      <option value="rejected">Reject</option>
                    </select>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
        {!applications.length && (
          <EmptyState text="No applications found yet." />
        )}
      </div>
    </div>
  );
}
