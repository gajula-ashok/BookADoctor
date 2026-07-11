function NotFound() {
  const styles = {
    container: {
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      flexDirection: "column",
      background: "#f5f5f5",
      fontFamily: "Arial",
    },
    title: {
      fontSize: "70px",
      color: "#dc3545",
      margin: 0,
    },
    text: {
      fontSize: "22px",
      color: "#555",
      marginTop: "10px",
    },
    button: {
      marginTop: "20px",
      padding: "10px 20px",
      background: "#0d6efd",
      color: "white",
      border: "none",
      borderRadius: "5px",
      cursor: "pointer",
    },
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>404</h1>
      <p style={styles.text}>Page Not Found</p>
      <button style={styles.button} onClick={() => window.location.href = "/"}>
        Go Home
      </button>
    </div>
  );
}

export default NotFound;