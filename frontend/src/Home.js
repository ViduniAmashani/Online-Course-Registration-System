import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/login");
  };

  const goToCourses = () => {
    navigate("/courses");
  };

  const goToDashboard = () => {
    navigate("/dashboard");
  };

  return (
    <div className="home-container">
      
      <header className="navbar">
        <div className="logo-section">
          <img src="logo.png" alt="eCampus Logo" className="logo" />
          <span className="brand-name">eCampus</span>
        </div>
        <nav className="nav-links">
          <a href="#" onClick={() => navigate("/home")}>Home</a>
          <a href="#" onClick={() => navigate("/about")}>About Us</a>
          <a href="#" onClick={goToCourses}>Courses</a>
          <a href="#" onClick={goToDashboard}>Dashboard</a>
        </nav>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </header>

      
      <div className="hero">
        <img src="figma home 4.jpg" alt="Hero" className="hero-image" />
        <div className="hero-text">
          <h2>Welcome to our online course registration platform —</h2>
          <p>
            your one-stop destination to explore, enroll, and manage a wide variety
            of educational programs. Whether you're looking to gain new skills,
            earn certifications, or advance your career, our system makes it
            easy and efficient.
          </p>
          <button className="get-started-btn" onClick={goToCourses}>
            Get Started
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-left">
          <p>📍 Address: 123 Learning Lane, Colombo, Sri Lanka</p>
          <p>📞 Hotline: +94 76 123 4567</p>
          <p>📧 Email: <a href="mailto:support@ecampus.edu">support@ecampus.edu</a></p>
        </div>
        <div className="footer-right">
          <p>📱 Follow Us</p>
          <p>[Facebook] [Twitter/x] [LinkedIn] [Instagram]</p>
        </div>
      </footer>
    </div>
  );
}

export default Home;
