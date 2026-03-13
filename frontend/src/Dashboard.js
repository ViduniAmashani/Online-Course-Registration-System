import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";  

const Dashboard = () => {
  const navigate = useNavigate();
  const [registeredCourses, setRegisteredCourses] = useState([]);

  
  useEffect(() => {
    const fetchRegisteredCourses = async () => {
      try {
        const email = localStorage.getItem("userEmail"); 
        if (!email) {
          console.error("No user email found. Please login again.");
          return;
        }

        const response = await fetch(`http://localhost:5000/api/payment/${email}`);
        const data = await response.json();
        setRegisteredCourses(data);
      } catch (error) {
        console.error("Error fetching registered courses:", error);
      }
    };

    fetchRegisteredCourses();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("userEmail"); 
    navigate("/login");
  };

  const goToCourses = () => {
    navigate("/courses");
  };

  return (
    <div className="dashboard-page">
      
      <header className="dashboard-navbar">
        <div className="dashboard-logo-section">
          <img src="logo.png" alt="eCampus Logo" className="dashboard-logo" />
          <span className="dashboard-brand-name">eCampus</span>
        </div>
        <nav className="dashboard-nav-links">
          <a href="#" onClick={() => navigate("/home")}>Home</a>
          <a href="#" onClick={() => navigate("/about")}>About Us</a>
          <a href="#" onClick={goToCourses}>Courses</a>
          <a href="#" onClick={() => navigate("/dashboard")}>Dashboard</a> 
        </nav>
        <button className="dashboard-logout-btn" onClick={handleLogout}>Logout</button>
      </header>

      
      <div className="dashboard-content">
        <h1 className="dashboard-title">📚 My Dashboard</h1>

        <div className="dashboard-course-list">
          {registeredCourses.length > 0 ? (
            registeredCourses.map((course, index) => (
              <div key={index} className="dashboard-course-card">
                <h2>{course.courseName || course.course}</h2>
                <div className="dashboard-price">
                  Rs. {course.coursePrice || "N/A"}
                </div>
                <div className="dashboard-payment">
                  Payment: {course.paymentStatus || "Pending"}
                </div>
              </div>
            ))
          ) : (
            <p className="dashboard-no-courses">
              You haven’t registered for any courses yet.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
