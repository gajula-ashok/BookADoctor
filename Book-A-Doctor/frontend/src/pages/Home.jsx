import { Link } from "react-router-dom";

function Home() {
  const styles = {
    page: {
      fontFamily: "Arial, sans-serif",
      background: "#f4f8fc",
      minHeight: "100vh",
    },

    navbar: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      background: "#0d6efd",
      color: "white",
      padding: "15px 40px",
    },

    logo: {
      fontSize: "28px",
      fontWeight: "bold",
    },

    navLinks: {
      display: "flex",
      gap: "20px",
    },

    link: {
      color: "white",
      textDecoration: "none",
      fontSize: "18px",
      fontWeight: "bold",
    },

    hero: {
      display: "flex",
      justifyContent: "space-around",
      alignItems: "center",
      padding: "60px",
      flexWrap: "wrap",
    },

    text: {
      maxWidth: "500px",
    },

    heading: {
      fontSize: "48px",
      color: "#0d6efd",
      marginBottom: "20px",
    },

    para: {
      fontSize: "20px",
      color: "#555",
      lineHeight: "30px",
      marginBottom: "25px",
    },

    button: {
      background: "#0d6efd",
      color: "white",
      padding: "14px 30px",
      border: "none",
      borderRadius: "8px",
      cursor: "pointer",
      fontSize: "18px",
    },

    image: {
      width: "350px",
      borderRadius: "20px",
    },

    services: {
      textAlign: "center",
      padding: "50px",
    },

    cards: {
      display: "flex",
      justifyContent: "center",
      gap: "25px",
      flexWrap: "wrap",
      marginTop: "30px",
    },

    card: {
      width: "260px",
      background: "white",
      borderRadius: "12px",
      padding: "25px",
      boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
    },

    footer: {
      background: "#0d6efd",
      color: "white",
      textAlign: "center",
      padding: "20px",
      marginTop: "40px",
    },
  };

  return (
    <div style={styles.page}>
      <nav style={styles.navbar}>
        <h2 style={styles.logo}>🩺 Book-A-Doctor</h2>

        <div style={styles.navLinks}>
          <Link to="/" style={styles.link}>Home</Link>
          <Link to="/adminHome" style={styles.link}>Admin Dashboard</Link>
          <Link to="/userHome" style={styles.link}>User Dashboard</Link>
          <Link to="/about" style={styles.link}>About</Link>
          <Link to="/contact" style={styles.link}>Contact</Link>
          <Link to="/notifications" style={styles.link}>Notifications</Link>
          <Link to="/login" style={styles.link}>Login</Link>
        </div>
      </nav>

      <section style={styles.hero}>
        <div style={styles.text}>
          <h1 style={styles.heading}>Your Health, Our Priority</h1>

          <p style={styles.para}>
            Book appointments with experienced doctors quickly and easily.
            Get quality healthcare from trusted professionals anytime.
          </p>

          <Link to="/login">
            <button style={styles.button}>Book Appointment</button>
          </Link>
        </div>

        <img
          style={styles.image}
          src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=700"
          alt="Doctor"
        />
      </section>

      <section style={styles.services}>
        <h2 style={{ color: "#0d6efd", fontSize: "36px" }}>
          Our Services
        </h2>

        <div style={styles.cards}>
          <div style={styles.card}>
            <h3>👨‍⚕️ Expert Doctors</h3>
            <p>Consult highly qualified doctors.</p>
          </div>

          <div style={styles.card}>
            <h3>📅 Easy Booking</h3>
            <p>Book appointments in a few clicks.</p>
          </div>

          <div style={styles.card}>
            <h3>💊 Medical Records</h3>
            <p>Maintain secure health history.</p>
          </div>
        </div>
      </section>

      <footer style={styles.footer}>
        © 2026 Book-A-Doctor | All Rights Reserved
      </footer>
    </div>
  );
}

export default Home;