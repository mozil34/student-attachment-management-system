import React from "react";
import EmptyState from "../components/EmptyState.jsx";
export default function Organizations({
  user,
  organizations,
  orgForm,
  setOrgForm,
  busy,
  onSubmitForm,
}) {
 
  const canManage = ["admin", "coordinator"].includes(user.role);
  return (
    <>
      <div className="panel">
        <h3>Organizations</h3>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Address</th>
                <th>Contact person</th>
                <th>Email</th>
                <th>Phone</th>
              </tr>
            </thead>
            <tbody>
              {organizations.map((o) => (
                <tr key={o.id}>
                  <td>{o.name}</td>
                  <td>{o.address || "—"}</td>
                  <td>{o.contact_person || "—"}</td>
                  <td>{o.email || "—"}</td>
                  <td>{o.phone || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {!organizations.length && (
            <EmptyState text="No organizations added yet." />
          )}
        </div>
      </div>
      {canManage && (
        <div className="panel">
          <h3>Add organization</h3>
          <form
            className="form-grid"
            onSubmit={(e) =>
              onSubmitForm(e, "/organizations", orgForm, () =>
                setOrgForm({
                  name: "",
                  address: "",
                  contact_person: "",
                  email: "",
                  phone: "",
                  TypeOrg: "",
                }),
              )
            }
          >
            <label>
              Name
              <input
                required
                value={orgForm.name}
                onChange={(e) =>
                  setOrgForm({ ...orgForm, name: e.target.value })
                }
              />
            </label>
            <label>
              Address
              <input
                value={orgForm.address}
                onChange={(e) =>
                  setOrgForm({ ...orgForm, address: e.target.value })
                }
              />
            </label>
            <label>
              Contact person
              <input
                value={orgForm.contact_person}
                onChange={(e) =>
                  setOrgForm({ ...orgForm, contact_person: e.target.value })
                }
              />
            </label>
            <label>
              Email
              <input
                type="email"
                value={orgForm.email}
                onChange={(e) =>
                  setOrgForm({ ...orgForm, email: e.target.value })
                }
              />
            </label>
            <label>
              Phone
              <input
                value={orgForm.phone}
                onChange={(e) =>
                  setOrgForm({ ...orgForm, phone: e.target.value })
                }
              />
            </label>
            <button disabled={busy}>Save organization</button>
          </form>
        </div>
      )}
    </>
  );
}
