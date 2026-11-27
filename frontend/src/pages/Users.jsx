import React from "react";
import EmptyState from "../components/EmptyState.jsx";
export default function Users({ users }) {
  return (
    <div className="panel">
      <h3>System users</h3>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Student number</th>
              <th>Course</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.full_name}</td>
                <td>{u.email}</td>
                <td>{u.role}</td>
                <td>{u.student_number || "—"}</td>
                <td>{u.course || "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {!users.length && <EmptyState text="No users found." />}
      </div>
      <p className="muted">
        Public registration creates student accounts. Create the first
        administrator directly in the database using the setup instructions.
      </p>
    </div>
  );
}
