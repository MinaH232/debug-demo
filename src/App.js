import React, { useState } from "react";
import Counter from "./Counter";
import UserList from "./UserList";
import "./App.css";

function App() {
  const [users, setUsers] = useState([{ name: "Alice" }, { name: "Bob" }]);

  return (
    <div className="App">
      <h1>Debug Demo</h1>
      <div className="counter">
        <Counter initialCount={0} />
      </div>
      <div className="user-list">
        <UserList users={users} />
      </div>
    </div>
  );
}

export default App;
