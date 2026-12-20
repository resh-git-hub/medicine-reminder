
import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./EditMedicine.css";

function EditMedicine() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [medicine, setMedicine] = useState({
    medicineName: "",
    dosage: "",
    date: "",
    time: "",
    notes: "",
  });

  // Load existing medicine details
  useEffect(() => {
    const medicines =
      JSON.parse(localStorage.getItem("medicines")) || [];

    const selectedMedicine = medicines.find(
      (item) => String(item.id) === String(id)
    );

    if (selectedMedicine) {
      setMedicine(selectedMedicine);
    } else {
      alert("Medicine not found!");
      navigate("/");
    }
  }, [id, navigate]);

  // Handle input changes
  const handleChange = (e) => {
    setMedicine({
      ...medicine,
      [e.target.name]: e.target.value,
    });
  };

  // Save updated medicine
  const handleSubmit = (e) => {
    e.preventDefault();

    const medicines =
      JSON.parse(localStorage.getItem("medicines")) || [];

    const updatedMedicines = medicines.map((item) =>
      String(item.id) === String(id)
        ? { ...item, ...medicine }
        : item
    );

    localStorage.setItem(
      "medicines",
      JSON.stringify(updatedMedicines)
    );

    alert("Medicine updated successfully!");

    navigate("/");
  };

  return (
    <div className="edit-medicine-page">

      <header className="edit-header">
        <h2>MediCare</h2>

        <button onClick={() => navigate("/")}>
          Back to Dashboard
        </button>
      </header>

      <div className="edit-container">

        <h1>Edit Medicine</h1>
        <p>Update your medicine schedule details.</p>

        <form onSubmit={handleSubmit}>

          <label>Medicine Name</label>
          <input
            type="text"
            name="medicineName"
            value={medicine.medicineName}
            onChange={handleChange}
            required
          />

          <label>Dosage</label>
          <input
            type="text"
            name="dosage"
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
            value={medicine.notes || ""}
            onChange={handleChange}
          />

          <button type="submit" className="update-btn">
            Update Medicine
          </button>

        </form>

      </div>
    </div>
  );
}

export default EditMedicine;
