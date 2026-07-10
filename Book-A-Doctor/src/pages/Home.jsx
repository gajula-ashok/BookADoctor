import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <>
      <header className="navbar">
        <div className="logo">
          🏥 Book Your Doctor
        </div>

        <nav>
          <a href="/">Home</a>
          <a href="/">Doctors</a>
          <a href="/">Services</a>
          <a href="/">About</a>
          <a href="/">Contact</a>
        </nav>
        <button className="login-btn">
        <Link to="/login">Login</Link>
        </button>
      </header>
      <section className="hero">

        <div className="left">

          <h1>
            Your Health 
            Our Priority
          </h1>

          <p>
            Book appointments with experienced doctors anytime,
            anywhere. Fast, secure and trusted healthcare services.
          </p>

          <button className="book-btn">
            Book Appointment
          </button>

        </div>

        <div className="right">

          <img
            src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=700"
            alt="Doctor"
          />

        </div>

      </section>

      <section className="services">

        <h2>Our Services</h2>

        <div className="cards">

          <div className="card">
            👨‍⚕️
            <h3>Expert Doctors</h3>
            <p>Consult experienced specialists.</p>
          </div>

          <div className="card">
            📅
            <h3>Easy Booking</h3>
            <p>Book appointments instantly.</p>
          </div>

          <div className="card">
            💊
            <h3>Medical Records</h3>
            <p>Maintain secure health history.</p>
          </div>

        </div>

      </section>

      <footer>

        © 2026 Book Your Doctor | All Rights Reserved.

      </footer>

    </>
  );
}

export default Home;