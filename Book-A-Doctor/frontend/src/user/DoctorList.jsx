function DoctorList() {
  const doctors = [
    {
      id: 1,
      name: "Dr. Rajesh Kumar",
      specialization: "Cardiologist",
      experience: "10 Years",
    },
    {
      id: 2,
      name: "Dr. Priya Sharma",
      specialization: "Dermatologist",
      experience: "8 Years",
    },
    {
      id: 3,
      name: "Dr. Arun Reddy",
      specialization: "Orthopedic",
      experience: "12 Years",
    },
    {
      id: 4,
      name: "Dr. Sneha Patel",
      specialization: "Pediatrician",
      experience: "7 Years",
    },
  ];

  const styles = {
    container: {
      padding: "30px",
      background: "#f5f7fa",
      minHeight: "100vh",
      fontFamily: "Arial, sans-serif",
    },
    title: {
      textAlign: "center",
      color: "#0d6efd",
      marginBottom: "30px",
    },
    card: {
      background: "#fff",
      padding: "20px",
      borderRadius: "10px",
      marginBottom: "20px",
      boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
    },
    button: {
      background: "#0d6efd",
      color: "#fff",
      border: "none",
      padding: "10px 20px",
      borderRadius: "5px",
      cursor: "pointer",
      marginTop: "10px",
    },
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Available Doctors</h2>

      {doctors.map((doctor) => (
        <div key={doctor.id} style={styles.card}>
          <h3>{doctor.name}</h3>
          <p>
            <strong>Specialization:</strong> {doctor.specialization}
          </p>
          <p>
            <strong>Experience:</strong> {doctor.experience}
          </p>

          <button
            style={styles.button}
            onClick={() => alert(`Appointment booked with ${doctor.name}`)}
          >
            Book Appointment
          </button>
        </div>
      ))}
    </div>
  );
}

export default DoctorList;