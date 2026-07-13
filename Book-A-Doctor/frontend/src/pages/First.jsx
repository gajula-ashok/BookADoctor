import { useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";

function First() {
  const navigate = useNavigate();

  // Redirect if not logged in
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const handleBookClick = () => {
    navigate("/doctors");
  };

  return (
    <>
      <header className="navbar">
        <div className="logo">🏥 Book Your Doctor</div>

        <nav>
          <Link to="/home">Home</Link>
          <Link to="/doctors">Doctors</Link>
          <Link to="/services">Services</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>

        <button className="login-btn" onClick={handleLogout}>
          Logout
        </button>
      </header>

      <section className="hero">
        <div className="left">
          <h1>
            Your Health <br />
            Our Priority
          </h1>

          <p>
            Book appointments with experienced doctors anytime,
            anywhere. Fast, secure and trusted healthcare services.
          </p>

          <button className="book-btn" onClick={handleBookClick}>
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

      <footer>© 2026 Book Your Doctor | All Rights Reserved.</footer>

      {/* CSS inside same file */}
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: "Poppins", sans-serif;
        }

        body {
          background: #f8f9ff;
          color: #333;
        }

       .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 15px 60px;
          background: #fff;
          box-shadow: 0 2px 8px rgba(0,0,0,0.05);
          position: sticky;
          top: 0;
          z-index: 100;
        }

       .logo {
          font-size: 22px;
          font-weight: 700;
          color: #2563eb;
        }

        nav a {
          margin: 0 15px;
          text-decoration: none;
          color: #333;
          font-weight: 500;
        }

        nav a:hover {
          color: #2563eb;
        }

       .login-btn {
          background: #2563eb;
          color: white;
          border: none;
          padding: 8px 18px;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 600;
        }

       .login-btn:hover {
          background: #1e40af;
        }

       .hero {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 80px 60px;
        }

       .hero.left {
          max-width: 50%;
        }

       .hero h1 {
          font-size: 48px;
          color: #1e3a8a;
          line-height: 1.2;
        }

       .hero p {
          margin: 20px 0;
          color: #555;
          font-size: 16px;
        }

       .book-btn {
          background: #2563eb;
          color: white;
          border: none;
          padding: 12px 24px;
          border-radius: 10px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
        }

       .book-btn:hover {
          background: #1e40af;
        }

       .hero.right img {
          width: 450px;
          border-radius: 20px;
        }

       .services {
          text-align: center;
          padding: 60px 20px;
          background: #fff;
        }

       .services h2 {
          font-size: 32px;
          margin-bottom: 40px;
          color: #1e3a8a;
        }

       .cards {
          display: flex;
          justify-content: center;
          gap: 30px;
          flex-wrap: wrap;
        }

       .card {
          background: #f1f5ff;
          padding: 30px;
          border-radius: 15px;
          width: 280px;
          box-shadow: 0 4px 10px rgba(0,0,0,0.05);
          transition: 0.3s;
        }

       .card:hover {
          transform: translateY(-5px);
        }

       .card h3 {
          margin: 15px 0 10px;
          color: #2563eb;
        }

        footer {
          text-align: center;
          padding: 20px;
          background: #1e3a8a;
          color: white;
          margin-top: 40px;
        }

        @media (max-width: 768px) {
         .hero {
            flex-direction: column;
            text-align: center;
          }
         .hero.left {
            max-width: 100%;
          }
         .hero.right img {
            width: 100%;
            margin-top: 30px;
          }
        }
      `}</style>
    </>
  );
}

export default First;

