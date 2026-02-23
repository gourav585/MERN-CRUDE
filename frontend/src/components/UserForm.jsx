import { useState, useEffect } from "react";
import axios from "axios";

function UserForm({ selectedUser, refreshUsers, clearSelection }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [contect ,setcontect] = useState("")

  useEffect(() => {
    if (selectedUser) {
      setName(selectedUser.name);
      setEmail(selectedUser.email);
      setcontect(selectedUser.contect)
    }
  }, [selectedUser]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (selectedUser) {
      // UPDATE
      await axios.put(
        `http://localhost:5000/api/users/${selectedUser._id}`,
        { name, email,contect }
      );
      clearSelection();
    } else {
      // CREATE
      await axios.post("http://localhost:5000/api/users", { name, email,contect });
    }

    setName("");
    setEmail("");
    setcontect("")
    refreshUsers();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input type="number" placeholder="entr youe number" onChange={(e) =>setcontect(e.target.value)} />
      <button type="submit">
        {selectedUser ? "Update" : "Add"}
      </button>
    </form>
  );
}

export default UserForm;