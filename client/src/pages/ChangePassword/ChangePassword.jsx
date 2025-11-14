import React, { useState } from "react";
import Navbar from "../../components/Navbar/Navbar";
import { updatePassword } from "../../services/users";
import "./ChangePassword.css";

export default function ChangePassword() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleChangePassword = async () => {

    if (newPassword !== confirmPassword) {
      alert("New passwords do not match!");
    }else{
        const response = await updatePassword(currentPassword, newPassword)
        alert("password has been changed successfully!")
    }
  };

  return (
    <div>
      <Navbar />

      <div className="change-password-container">
        <h1>Change Password</h1>

        <form onSubmit={handleChangePassword}>
          <label>Current Password</label>
          <input
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            required
          />

          <label>New Password</label>
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
          />

          <label>Confirm New Password</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />

          <button type="submit" className="change-btn">
            Change Password
          </button>
        </form>
      </div>
    </div>
  );
}
