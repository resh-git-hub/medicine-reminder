
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [medicines, setMedicines] = useState([]);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Get local date in YYYY-MM-DD format
  const getLocalDate = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  // Convert database date into local date
  const getMedicineDate = (date) => {
    const d = new Date(date);

    return getLocalDate(d);
  };

  // Fetch medicines from MongoDB
  const fetchMedicines = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/medicines");

      console.log("MongoDB medicines:", response.data);

      if (Array.isArray(response.data)) {
        setMedicines(response.data);
      } else {
        setMedicines([]);
        setError("Unexpected data received from backend.");
      }

    } catch (error) {
      console.error("Error fetching medicines:", error);

      setError(
        error.response?.data?.message ||
        "Unable to load medicines. Check your backend server."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMedicines();
  }, []);

  // Refresh current time every minute
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);

    return () => clearInterval(timer);
  }, []);

  // Convert 24-hour time into Date object
  const getScheduledTime = (medicine) => {
    const [hours, minutes] = medicine.time.split(":").map(Number);

    const scheduled = new Date(medicine.date);

    scheduled.setHours(hours, minutes, 0, 0);

    return scheduled;
  };

  // Calculate medicine status
  const getStatus = (medicine) => {
    if (medicine.status === "Taken") {
      return "Taken";
    }

    const today = getLocalDate(currentTime);
    const medicineDate = getMedicineDate(medicine.date);

    if (medicineDate < today) {
      return "Missed";
    }

    if (medicineDate > today) {
      return "Upcoming";
    }

    const scheduled = getScheduledTime(medicine);

    const difference =
      scheduled.getTime() - currentTime.getTime();

    if (difference < 0) {
      return "Missed";
    }

    if (difference <= 60000) {
      return "Due Now";
    }

    return "Upcoming";
  };

  // Mark medicine as Taken in MongoDB
  const markTaken = async (id) => {
    try {
      const response = await API.put(`/medicines/${id}`, {
        status: "Taken"
      });

      setMedicines((prev) =>
        prev.map((medicine) =>
          medicine._id === id
            ? response.data.medicine
            : medicine
        )
      );

    } catch (error) {
      console.error("Error updating medicine:", error);
      alert("Unable to update medicine.");
    }
  };

  // Delete medicine from MongoDB
  const deleteMedicine = async (id) => {
    if (!window.confirm("Are you sure you want to delete this medicine?")) {
      return;
    }

    try {
      await API.delete(`/medicines/${id}`);

      setMedicines((prev) =>
        prev.filter((medicine) => medicine._id !== id)
      );

      alert("Medicine deleted successfully!");

    } catch (error) {
      console.error("Error deleting medicine:", error);
      alert("Unable to delete medicine.");
    }
  };

  // Filter today's medicines
  const filteredMedicines = medicines
    .filter((medicine) =>
      medicine.medicineName
        ?.toLowerCase()
        .includes(search.toLowerCase())
    )
    .filter((medicine) =>
      getMedicineDate(medicine.date) === getLocalDate(currentTime)
    )
    .sort((a, b) =>
      getScheduledTime(a) - getScheduledTime(b)
    );

  // Calculate summary
  const counts = {
    total: filteredMedicines.length,

    due: filteredMedicines.filter(
      (m) => getStatus(m) === "Due Now"
    ).length,

    upcoming: filteredMedicines.filter(
      (m) => getStatus(m) === "Upcoming"
    ).length,

    missed: filteredMedicines.filter(
      (m) => getStatus(m) === "Missed"
    ).length,

    taken: filteredMedicines.filter(
      (m) => getStatus(m) === "Taken"
    ).length,
  };

  return (
    <div className="dashboard">

      {/* Header */}
      <header className="dashboard-header">
        <h2>MediCare</h2>

        <button
          className="add-btn"
          onClick={() => navigate("/add-medicine")}
        >
          + Add Medicine
        </button>
      </header>

      <main className="dashboard-content">

        {/* Welcome Section */}
        <div className="welcome-section">
          <h1>Medicine Dashboard</h1>

          <p>Manage your daily medicine schedule.</p>

          <p>{currentTime.toDateString()}</p>
        </div>

        {/* Summary Cards */}
        <div className="summary-cards">

          <div className="summary-card">
            <h3>Total Medicines</h3>
            <h2>{counts.total}</h2>
          </div>

          <div className="summary-card due">
            <h3>Due Now</h3>
            <h2>{counts.due}</h2>
          </div>

          <div className="summary-card upcoming">
            <h3>Upcoming</h3>
            <h2>{counts.upcoming}</h2>
          </div>

          <div className="summary-card missed">
            <h3>Missed</h3>
            <h2>{counts.missed}</h2>
          </div>

          <div className="summary-card taken">
            <h3>Taken</h3>
            <h2>{counts.taken}</h2>
          </div>

        </div>

        {/* Medicine Section */}
        <section className="medicine-section">

          <div className="section-heading">
            <h2>Today's Medicines</h2>

            <input
              type="text"
              placeholder="Search medicine..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="medicine-list">

            {loading ? (
              <p>Loading medicines...</p>

            ) : error ? (
              <p>{error}</p>

            ) : filteredMedicines.length === 0 ? (
              <p>No medicines found for today.</p>

            ) : (

              filteredMedicines.map((medicine) => {

                const status = getStatus(medicine);

                return (
                  <div
                    className="medicine-card"
                    key={medicine._id}
                  >

                    <div className="medicine-info">

                      <h3>{medicine.medicineName}</h3>

                      <p>
                        Dosage: {medicine.dosage}
                      </p>

                      <p>
                        Time: {medicine.time}
                      </p>

                      {medicine.notes && (
                        <p>
                          Notes: {medicine.notes}
                        </p>
                      )}

                    </div>

                    <span
                      className={`status ${status
                        .toLowerCase()
                        .replace(" ", "-")}`}
                    >
                      {status}
                    </span>

                    <div className="medicine-actions">

                      {status !== "Taken" && (
                        <button
                          className="taken-btn"
                          onClick={() =>
                            markTaken(medicine._id)
                          }
                        >
                          Mark Taken
                        </button>
                      )}

                      <button
                        className="edit-btn"
                        onClick={() =>
                          navigate(
                            `/edit-medicine/${medicine._id}`
                          )
                        }
                      >
                        Edit
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() =>
                          deleteMedicine(medicine._id)
                        }
                      >
                        Delete
                      </button>

                    </div>

                  </div>
                );
              })

            )}

          </div>
        </section>

      </main>
    </div>
  );
}

export default Dashboard;
