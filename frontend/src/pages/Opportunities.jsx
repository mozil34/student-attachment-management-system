import React from "react";
import OpportunityTable from "../components/OpportunityTable.jsx";
export default function Opportunities({
  user,
  opportunities,
  organizations,
  oppForm,
  setOppForm,
  busy,
  onSubmitForm,
  onApply,
}) {
  const canPublish = ["admin", "coordinator"].includes(user.role);
  return (
    <>
      <div className="panel">
        <div className="panel-head">
          <div>
            <h3>Attachment opportunities</h3>
            <p>Browse available opportunities and apply.</p>
          </div>
        </div>
        <OpportunityTable
          rows={opportunities}
          role={user.role}
          onApply={onApply}
        />
      </div>
      {canPublish && (
        <div className="panel">
          <h3>Publish opportunity</h3>
          <form
            className="form-grid"
            onSubmit={(e) =>
              onSubmitForm(e, "/opportunities", oppForm, () =>
                setOppForm({
                  organization_id: "",
                  title: "",
                  description: "",
                  field_of_study: "",
                  slots: 1,
                  deadline: "",
                }),
              )
            }
          >
            <label>
              Organization
              <select
                required
                value={oppForm.organization_id}
                onChange={(e) =>
                  setOppForm({ ...oppForm, organization_id: e.target.value })
                }
              >
                <option value="">Select organization</option>
                {organizations.map((o) => (
                  <option value={o.id} key={o.id}>
                    {o.name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Title
              <input
                required
                value={oppForm.title}
                onChange={(e) =>
                  setOppForm({ ...oppForm, title: e.target.value })
                }
              />
            </label>
            <label>
              Field of study
              <input
                value={oppForm.field_of_study}
                onChange={(e) =>
                  setOppForm({ ...oppForm, field_of_study: e.target.value })
                }
              />
            </label>
            <label>
              Number of slots
              <input
                type="number"
                min="1"
                value={oppForm.slots}
                onChange={(e) =>
                  setOppForm({ ...oppForm, slots: e.target.value })
                }
              />
            </label>
            <label>
              Deadline
              <input
                type="date"
                value={oppForm.deadline}
                onChange={(e) =>
                  setOppForm({ ...oppForm, deadline: e.target.value })
                }
              />
            </label>
            <label className="wide">
              Description
              <textarea
                value={oppForm.description}
                onChange={(e) =>
                  setOppForm({ ...oppForm, description: e.target.value })
                }
              />
            </label>
            <button disabled={busy}>Publish opportunity</button>
          </form>
        </div>
      )}
    </>
  );
}
