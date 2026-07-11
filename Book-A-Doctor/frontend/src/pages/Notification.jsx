import { useState } from "react";

function Notifications() {
  const [notifications] = useState([
    {
      id: 1,
      title: "Appointment Confirmed",
      message: "Your appointment with Dr. Sharma has been confirmed.",
    },
    {
      id: 2,
      title: "Doctor Approved",
      message: "Your doctor application has been approved successfully.",
    },
    {
      id: 3,
      title: "Reminder",
      message: "You have an appointment tomorrow at 10:00 AM.",
    },
    {
      id: 4,
      title: "Prescription Uploaded",
      message: "Your doctor has uploaded your prescription.",
    },
  ]);

  const styles = {
    container: {
      minHeight: "100vh",
      background: "#f4f7fc",
      padding: "30px",
      fontFamily: "Arial, sans-serif",
    },

    heading: {
      textAlign: "center",
      color: "#0d6efd",
      marginBottom: "30px",
    },

    card: {
      background: "#fff",
      padding: "20px",
      borderRadius: "10px",
      marginBottom: "20px",
      boxShadow: "0 5px 12px rgba(0,0,0,0.15)",
    },

    title: {
      color: "#0d6efd",
      marginBottom: "10px",
    },

    message: {
      color: "#555",
      marginBottom: "15px",
    },

    button: {
      background: "#0d6efd",
      color: "#fff",
      border: "none",
      padding: "10px 18px",
      borderRadius: "5px",
      cursor: "pointer",
    },
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Notifications</h1>

      {notifications.map((item) => (
        <div key={item.id} style={styles.card}>
          <h3 style={styles.title}>{item.title}</h3>
          <p style={styles.message}>{item.message}</p>

          <button
            style={styles.button}
            onClick={() => alert("Notification Marked as Read")}
          >
            Mark as Read
          </button>
        </div>
      ))}
    </div>
  );
}

export default Notifications;