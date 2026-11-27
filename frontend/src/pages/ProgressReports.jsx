import React from "react";
import EmptyState from "../components/EmptyState.jsx";
export default function ProgressReports({
  user,
  progress,
  placements,
  progressForm,
  setProgressForm,
  busy,
  onSubmitForm,
  onFeedback,
}) {
  const canReview = [
    "admin",
    "coordinator",
    "supervisor",
    "industry_supervisor",
  ].includes(user.role);
  const activePlacements = placements.filter((p) => p.status === "active");
  return (
    <div className="panel">
      <div className="panel-head">
        <div>
          <h3>Progress reports</h3>
          <p>Weekly student activity and supervisor feedback.</p>
        </div>
      </div>
      {user.role === "student" && (
        <form
          className="form-grid"
          onSubmit={(e) =>
            onSubmitForm(e, "/progress", progressForm, () =>
              setProgressForm({
                placement_id: "",
                week_number: 1,
                activities: "",
                skills_learned: "",
                challenges: "",
              }),
            )
          }
        >
          <label>
            Active placement
            <select
              required
              value={progressForm.placement_id}
              onChange={(e) =>
                setProgressForm({
                  ...progressForm,
                  placement_id: e.target.value,
                })
              }
            >
              <option value="">Select placement</option>
              {activePlacements.map((p) => (
                <option value={p.id} key={p.id}>
                  {p.organization_name} (#{p.id})
                </option>
              ))}
            </select>
          </label>
          <label>
            Week number
            <input
              type="number"
              min="1"
              max="52"
              required
              value={progressForm.week_number}
              onChange={(e) =>
                setProgressForm({
                  ...progressForm,
                  week_number: e.target.value,
                })
              }
            />
          </label>
          <label className="wide">
            Activities completed
            <textarea
              required
              value={progressForm.activities}
              onChange={(e) =>
                setProgressForm({ ...progressForm, activities: e.target.value })
              }
            />
          </label>
          <label className="wide">
            Skills learned
            <textarea
              value={progressForm.skills_learned}
              onChange={(e) =>
                setProgressForm({
                  ...progressForm,
                  skills_learned: e.target.value,
                })
              }
            />
          </label>
          <label className="wide">
            Challenges faced
            <textarea
              value={progressForm.challenges}
              onChange={(e) =>
                setProgressForm({ ...progressForm, challenges: e.target.value })
              }
            />
          </label>
          <button disabled={busy || !activePlacements.length}>
            Submit report
          </button>
        </form>
      )}
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Student</th>
              <th>Organization</th>
              <th>Week</th>
              <th>Activities</th>
              <th>Status</th>
              {canReview && <th>Action</th>}
            </tr>
          </thead>
          <tbody>
            {progress.map((r) => (
              <tr key={r.id}>
                <td>{r.student_name}</td>
                <td>{r.organization_name}</td>
                <td>{r.week_number}</td>
                <td className="truncate">{r.activities}</td>
                <td>
                  <span className={`status ${r.status}`}>{r.status}</span>
                </td>
                {canReview && (
                  <td>
                    <button
                      className="secondary small-btn"
                      onClick={() => onFeedback(r.id)}
                    >
                      Add feedback
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
        {!progress.length && (
          <EmptyState text="No progress reports have been submitted." />
        )}
      </div>
    </div>
  );
}
