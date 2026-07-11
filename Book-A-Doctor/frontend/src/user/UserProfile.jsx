function UserProfile() {
  const styles = {
    container: {
      minHeight: "100vh",
      background: "#f4f7fc",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "20px",
      fontFamily: "Arial, sans-serif",
    },

    card: {
      width: "400px",
      background: "#fff",
      borderRadius: "10px",
      padding: "25px",
      boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
    },

    title: {
      textAlign: "center",
      color: "#0d6efd",
      marginBottom: "20px",
    },

    image: {
      width: "120px",
      height: "120px",
      borderRadius: "50%",
      display: "block",
      margin: "0 auto 20px",
      border: "3px solid #0d6efd",
    },

    label: {
      fontWeight: "bold",
      color: "#333",
      marginTop: "12px",
    },

    value: {
      color: "#555",
      marginBottom: "10px",
    },

    button: {
      width: "100%",
      padding: "10px",
      marginTop: "20px",
      background: "#0d6efd",
      color: "#fff",
      border: "none",
      borderRadius: "5px",
      cursor: "pointer",
      fontSize: "16px",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>User Profile</h2>

        <img
          src="https://via.placeholder.com/120"
          alt="Profile"
          style={styles.image}
        />

        <p style={styles.label}>Name</p>
        <p style={styles.value}>Ashok Chiru</p>

        <p style={styles.label}>Email</p>
        <p style={styles.value}>ashok@example.com</p>

        <p style={styles.label}>Phone</p>
        <p style={styles.value}>9876543210</p>

        <p style={styles.label}>Age</p>
        <p style={styles.value}>22</p>

        <p style={styles.label}>Gender</p>
        <p style={styles.value}>Male</p>

        <button style={styles.button}>Edit Profile</button>
      </div>
    </div>
  );
}

export default UserProfile;