function About() {
  const styles = {
    container: {
      minHeight: "100vh",
      background: "#f4f7fc",
      padding: "40px",
      fontFamily: "Arial, sans-serif",
    },

    heading: {
      textAlign: "center",
      color: "#0d6efd",
      marginBottom: "10px",
      fontSize: "40px",
    },

    subtitle: {
      textAlign: "center",
      color: "#666",
      marginBottom: "40px",
      fontSize: "18px",
    },

    card: {
      background: "#fff",
      padding: "25px",
      borderRadius: "10px",
      boxShadow: "0 5px 12px rgba(0,0,0,0.15)",
      marginBottom: "25px",
    },

    title: {
      color: "#0d6efd",
      marginBottom: "10px",
    },

    text: {
      color: "#555",
      lineHeight: "1.8",
      fontSize: "16px",
    },

    list: {
      color: "#555",
      lineHeight: "2",
      paddingLeft: "20px",
      fontSize: "16px",
    },
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>About Book Your Doctor</h1>

      <p style={styles.subtitle}>
        Your Health, Our Priority
      </p>

      <div style={styles.card}>
        <h2 style={styles.title}>Who We Are</h2>

        <p style={styles.text}>
          Book Your Doctor is an online healthcare appointment booking
          platform designed to connect patients with qualified doctors.
          It helps users book appointments quickly, manage medical
          records, and receive healthcare services from anywhere.
        </p>
      </div>

      <div style={styles.card}>
        <h2 style={styles.title}>Our Mission</h2>

        <p style={styles.text}>
          Our mission is to simplify healthcare by providing an easy,
          secure, and reliable online appointment booking system for
          patients and doctors.
        </p>
      </div>

      <div style={styles.card}>
        <h2 style={styles.title}>Our Vision</h2>

        <p style={styles.text}>
          To become India's leading digital healthcare platform by
          improving accessibility, efficiency, and quality of medical
          services.
        </p>
      </div>

      <div style={styles.card}>
        <h2 style={styles.title}>Why Choose Us?</h2>

        <ul style={styles.list}>
          <li>✔ Easy Online Appointment Booking</li>
          <li>✔ Verified and Experienced Doctors</li>
          <li>✔ Secure Patient Information</li>
          <li>✔ Digital Prescription Support</li>
          <li>✔ Fast and User-Friendly Interface</li>
          <li>✔ 24×7 Online Access</li>
        </ul>
      </div>

      <div style={styles.card}>
        <h2 style={styles.title}>Our Services</h2>

        <ul style={styles.list}>
          <li>Book Doctor Appointments</li>
          <li>Apply as Doctor</li>
          <li>Manage Appointments</li>
          <li>Upload Medical Documents</li>
          <li>Receive Notifications</li>
          <li>User Profile Management</li>
        </ul>
      </div>
    </div>
  );
}

export default About;