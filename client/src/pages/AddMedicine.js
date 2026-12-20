
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import "./AddMedicine.css";

function AddMedicine() {
  const navigate = useNavigate();

  const [medicine, setMedicine] = useState({
    medicineName: "",
    dosage: "",
    date: "",
    time: "",
    notes: "",
  });

  const handleChange = (e) => {
    setMedicine({
      ...medicine,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const newMedicine = {
        ...medicine,
        user: "6b27b1560a01a4a354cdead3",
        status: "Pending",
      };

      const response = await API.post("/medicines", newMedicine);

      alert("Medicine added successfully!");

      console.log("Saved medicine:", response.data);

      navigate("/");
    } catch (error) {
      console.error("Error adding medicine:", error);

      alert(
        error.response?.data?.message ||
        "Failed to add medicine. Please check the backend."
      );
    }
  };

  return (
    <div className="add-medicine-page">
      <div className="add-medicine-header">
        <h2>MediCare</h2>

        <button onClick={() => navigate("/")}>
          Back to Dashboard
        </button>
      </div>

      <div className="add-medicine-container">
        <h1>Add New Medicine</h1>
        <p>Enter your medicine schedule details below.</p>

        <form onSubmit={handleSubmit}>
          <label>Medicine Name</label>
          <input
            type="text"
            name="medicineName"
            placeholder="Enter medicine name"
            value={medicine.medicineName}
            onChange={handleChange}
            required
          />

          <label>Dosage</label>
          <input
            type="text"
            name="dosage"
            placeholder="Example: 500 mg"
            value={medicine.dosage}
            onChange={handleChange}
            required
          />

          <label>Medicine Date</label>
          <input
            type="date"
            name="date"
            value={medicine.date}
            onChange={handleChange}
            required
          />

          <label>Medicine Time</label>
          <input
            type="time"
            name="time"
            value={medicine.time}
            onChange={handleChange}
            required
          />

          <label>Notes (Optional)</label>
          <textarea
            name="notes"
            placeholder="Enter additional notes"
            value={medicine.notes}
            onChange={handleChange}
          />

          <button type="submit" className="save-medicine-btn">
            Save Medicine
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddMedicine;
