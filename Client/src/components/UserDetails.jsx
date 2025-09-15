import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api";
import "../styles/UserDetails.css";

function UserDetails() {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    api
      .get(`/users/${id}`)
      .then((res) => setUser(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!user) {
    return <p>Loading user...</p>;
  }

  return (
    <div className="user-details">
      <h2>User Details</h2>
      <p>
        <strong>Name:</strong> {user.name}
      </p>
      <p>
        <strong>Email:</strong> {user.email}
      </p>
      <p>
        <strong>Phone:</strong> {user.phone}
      </p>
      <p>
        <strong>Company:</strong> {user.company}
      </p>
      <h3>Address</h3>
      <p>
        {user.street}, {user.city}, {user.zip}
      </p>
      <h3>Geo Location</h3>
      <p>Latitude: {user.lat}</p>
      <p>Longitude: {user.lng}</p>
      <Link to="/">Back to List</Link>
    </div>
  );
}

export default UserDetails;
