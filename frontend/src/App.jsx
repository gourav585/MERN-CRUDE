import { useState } from "react";
import UserForm from "./components/UserForm";
import UserList from "./components/UserList";

function App() {
  const [selectedUser, setSelectedUser] = useState(null);

  return (
    <div>
      <h2>MERN CRUD App</h2>

      <UserForm
        selectedUser={selectedUser}
        refreshUsers={() => window.location.reload()}
        clearSelection={() => setSelectedUser(null)}
      />

      <UserList setSelectedUser={setSelectedUser} />
    </div>
  );
}

export default App;