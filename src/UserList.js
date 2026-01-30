import React from "react";

function UserList({ users }) {
  return (
    <>
      <h2>Users:</h2>
      <ul>
        {users.map((user, index) => (
          <li key={index}>{user.name}</li>
        ))}
      </ul>
    </>
  );
}

export default UserList;
