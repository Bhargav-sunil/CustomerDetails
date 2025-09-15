import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api";
import "../styles/UserForm.css";

function UserForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;
  const [user, setUser] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    street: "",
    city: "",
    zip: "",
    lat: "",
    lng: "",
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isEdit) {
      api
        .get(`/users/${id}`)
        .then((res) => setUser(res.data))
        .catch((err) => console.error(err));
    }
  }, [id, isEdit]);

  function handleChange(e) {
    setUser({ ...user, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const apiCall = isEdit
      ? api.put(`/users/${id}`, user)
      : api.post("/users", user);

    apiCall
      .then(() => navigate("/"))
      .catch((err) => {
        if (err.response && err.response.data && err.response.data.error) {
          setErrors({ server: err.response.data.error });
        } else {
          console.error(err);
        }
      });
  }

  return (
    <div className="user-form">
      <h2>{isEdit ? "Edit User" : "Add User"}</h2>
      {errors.server && <p className="error">{errors.server}</p>}
      <form onSubmit={handleSubmit}>
        {/*Info */}
        <div className="form-group">
          <label>
            Name:<span>*</span>
          </label>
          <input
            name="name"
            value={user.name}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>
            Email:<span>*</span>
          </label>
          <input
            name="email"
            type="email"
            value={user.email}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>
            Phone:<span>*</span>
          </label>
          <input
            name="phone"
            value={user.phone}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>
            Company:<span>*</span>
          </label>
          <input
            name="company"
            value={user.company}
            onChange={handleChange}
            required
          />
        </div>
        {/* Address */}
        <div className="form-group">
          <label>
            Street:<span>*</span>
          </label>
          <input
            name="street"
            value={user.street}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>
            City:<span>*</span>
          </label>
          <input
            name="city"
            value={user.city}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>
            Zip:<span>*</span>
          </label>
          <input name="zip" value={user.zip} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>
            Latitude:<span>*</span>
          </label>
          <input name="lat" value={user.lat} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>
            Longitude:<span>*</span>
          </label>
          <input name="lng" value={user.lng} onChange={handleChange} required />
        </div>
        <button type="submit">{isEdit ? "Update" : "Add"} User</button>
      </form>
    </div>
  );
}

export default UserForm;
