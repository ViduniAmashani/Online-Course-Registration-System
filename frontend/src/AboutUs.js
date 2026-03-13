import React from 'react';
import { useNavigate } from 'react-router-dom';
import './AboutUs.css';

const AboutUs = () => {
  const navigate = useNavigate();

  const goToCourses = () => navigate('/courses');
  const goToDashboard = () => navigate('/dashboard'); 
  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  const courses = [
    { title: 'Web Development', description: 'Learn how to build modern and responsive websites using HTML, CSS, JavaScript, and frameworks like React.' },
    { title: 'Data Science', description: 'Understand data analysis, visualization, and machine learning techniques using Python and R.' },
    { title: 'Cybersecurity', description: 'Explore how to secure systems, prevent cyber attacks, and understand ethical hacking fundamentals.' },
    { title: 'Mobile App Development', description: 'Develop mobile apps for Android and iOS using tools like Flutter and React Native.' },
    { title: 'Cloud Computing', description: 'Gain knowledge in cloud infrastructure, deployment models, and services using AWS, Azure, and GCP.' },
  ];

  return (
    <div className="about-page-wrapper">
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

      <section className="intro">
        <h1>About eCampus</h1>
        <p>
          eCampus is an online education platform that empowers learners around the world by providing high-quality,
          accessible, and flexible courses across various domains. Whether you're a beginner or looking to upskill,
          eCampus helps you reach your learning goals with expert-led content.
        </p>
        <p>
          Our mission is to make education more accessible, affordable, and effective through innovative technology
          and passionate instructors.
        </p>
      </section>

      <section className="courses-section">
        <h2>Courses to Explore</h2>
        <div className="course-grid">
          {courses.map((course, index) => (
            <div key={index} className="course-card">
              <h3>{course.title}</h3>
              <p>{course.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="intro">
        <h1>Why Choose eCampus?</h1>
        <p>
          At eCampus, we are committed to delivering a user-friendly and engaging learning experience for all.
          Our platform features personalized dashboards, interactive assignments, and industry-recognized certifications.
        </p>
        <p>
          Whether you're pursuing a career change or expanding your knowledge, eCampus supports you every step of the way with
          mentorship, community forums, and real-world projects.
        </p>
        <p>
          Join thousands of learners who trust eCampus to unlock their potential and advance their futures.
        </p>
      </section>
    </div>
  );
};

export default AboutUs;
