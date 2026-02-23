import { useEffect, useState } from "react";
import axios from "axios";

function UserList({ setSelectedUser }) {
  const [users, setUsers] = useState([]);

  const fetchUsers = () => {
    axios.get("http://localhost:5000/api/users")
      .then(res => setUsers(res.data));
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const deleteUser = async (id) => {
    await axios.delete(`http://localhost:5000/api/users/${id}`);
    fetchUsers();
  };

  return (
    <div>
      {users.map(user => (
        <div key={user._id}>
          <p>{user.name} - {user.email} - {user.contect}</p>
          <button onClick={() => setSelectedUser(user)}>Edit</button>
          <button onClick={() => deleteUser(user._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default UserList;