import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";
import "../styles/UserList.css";

function UserList() {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchUsers();
  }, []);

  function fetchUsers() {
    api
      .get("/users")
      .then((res) => setUsers(res.data))
      .catch((err) => console.error(err));
  }

  function deleteUser(id) {
    if (window.confirm("Are you sure you want to delete this user?")) {
      api
        .delete(`/users/${id}`)
        .then(() => fetchUsers())
        .catch((err) => console.error(err));
    }
  }

  return (
    <div className="user-list">
      <h2>All Users</h2>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Company</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td data-label="Name">{u.name}</td>
              <td data-label="Email">{u.email}</td>
              <td data-label="Phone">{u.phone}</td>
              <td data-label="Company">{u.company}</td>
              <td data-label="Actions">
                <button onClick={() => navigate(`/view/${u.id}`)}>View</button>
                <button onClick={() => navigate(`/edit/${u.id}`)}>Edit</button>
                <button onClick={() => deleteUser(u.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UserList;
