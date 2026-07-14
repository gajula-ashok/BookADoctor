import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
   const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message Sent Successfully!");
    setForm({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
    navigate("/userHome");
  };

  const styles = {
    container: {
      minHeight: "100vh",
      background: "#f4f7fc",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "20px",
    },
    card: {
      width: "450px",
      background: "#fff",
      padding: "30px",
      borderRadius: "10px",
      boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
    },
    heading: {
      textAlign: "center",
      color: "#0d6efd",
      marginBottom: "20px",
    },
    input: {
      width: "100%",
      padding: "12px",
      marginBottom: "15px",
      border: "1px solid #ccc",
      borderRadius: "6px",
      fontSize: "16px",
      boxSizing: "border-box",
    },
    textarea: {
      width: "100%",
      padding: "12px",
      height: "120px",
      marginBottom: "15px",
      border: "1px solid #ccc",
      borderRadius: "6px",
      fontSize: "16px",
      boxSizing: "border-box",
    },
    button: {
      width: "100%",
      padding: "12px",
      background: "#0d6efd",
      color: "#fff",
      border: "none",
      borderRadius: "6px",
      fontSize: "18px",
      cursor: "pointer",
    },
    info: {
      marginTop: "25px",
      textAlign: "center",
      color: "#555",
      lineHeight: "1.8",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.heading}>Contact Us</h2>

        <form onSubmit={handleSubmit}>
          <input
            style={styles.input}
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            style={styles.input}
            type="email"
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <input
            style={styles.input}
            type="text"
            name="subject"
            placeholder="Subject"
            value={form.subject}
            onChange={handleChange}
            required
          />

          <textarea
            style={styles.textarea}
            name="message"
            placeholder="Enter your message"
            value={form.message}
            onChange={handleChange}
            required
          ></textarea>

          <button style={styles.button} type="submit">
            Send Message
          </button>
        </form>

        <div style={styles.info}>
          <h3>Book Your Doctor</h3>
          <p>📍 Hyderabad, Telangana</p>
          <p>📞 +91 9876543210</p>
          <p>📧 support@bookyourdoctor.com</p>
        </div>
      </div>
    </div>
  );
}

export default Contact;
