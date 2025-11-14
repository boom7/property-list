import { useState } from "react";

export default function UserSelector({ onUserSelect }) {
  const [selectedUser, setSelectedUser] = useState("");

  const sampleUsers = ["alice", "bob", "charlie"];

  function handleChange(e) {
    const user = e.target.value;
    setSelectedUser(user);
    onUserSelect(user);
  }

  return (
    <div style={{ marginBottom: "1rem" }}>
      <label>
        Select user:{" "}
        <select value={selectedUser} onChange={handleChange}>
          <option value="">--Choose--</option>
          {sampleUsers.map((user) => (
            <option key={user} value={user}>
              {user}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
