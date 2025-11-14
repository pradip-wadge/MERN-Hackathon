import React, { useState } from "react";
import Navbar from "../../components/Navbar/Navbar";
import "./EditProfile.css";

export default function EditProfile() {
  const [firstName, setFirstName] = useState("John");
  const [lastName, setLastName] = useState("Doe");
  const [email, setEmail] = useState("john@example.com");
  const [mobile, setMobile] = useState("+1234567890");
  const [dob, setDob] = useState("1990-01-01");

  const handleSave = (e) => {
    e.preventDefault();

    const updatedProfile = {
      firstName,
      lastName,
      email,
      mobile,
      dob,
    };

    console.log(updatedProfile);
    alert("Profile updated successfully!");
  };

  return (
    <div>
      <Navbar />

      <div className="edit-profile-container">
        <h1>Edit Profile</h1>

        <form onSubmit={handleSave}>
          <div className="row">
            <div className="col">
              <label>First Name</label>
              <input
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
              />
            </div>

            <div className="col">
              <label>Last Name</label>
              <input
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                required
              />
            </div>
          </div>

          <label>Email address</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Mobile Number</label>
          <input
            type="text"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            required
          />

          <label>Date of Birth</label>
          <input
            type="date"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
            required
          />

          <button type="submit" className="save-btn">
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
}
