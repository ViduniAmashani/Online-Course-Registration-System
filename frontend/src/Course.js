// Course.js
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Course.css';

const Course = () => {
  const navigate = useNavigate();
  const [adminCourses, setAdminCourses] = useState([]);

  const handleLogout = () => {
    localStorage.removeItem("userEmail"); 
    navigate("/login");
  };

  const goToCourses = () => {
    navigate("/courses");
  };

  // Fetch admin-added courses from backend
  useEffect(() => {
    fetch('http://localhost:5000/api/courses')
      .then(res => res.json())
      .then(data => setAdminCourses(data))
      .catch(err => console.error("Error fetching courses:", err));
  }, []);

  const courses = {
    "Technology & Programming": [
      {
        title: "Introduction to Python Programming",
        description: "Learn the basics of Python, one of the most popular programming languages.",
        price: "Rs. 4500"
      },
      {
        title: "Cybersecurity Fundamentals",
        description: "Understand core cybersecurity principles and how to protect digital assets.",
        price: "Rs. 5000"
      },
      {
        title: "Cloud Computing with AWS Basics",
        description: "Get started with Amazon Web Services and the basics of cloud computing.",
        price: "Rs. 6000"
      }
    ],
    "Business & Entrepreneurship": [
      {
        title: "Finance & Accounting",
        description: "Gain foundational knowledge in financial reporting and budgeting.",
        price: "Rs. 4000"
      },
      {
        title: "Leadership & Management",
        description: "Develop leadership skills to manage teams and projects effectively.",
        price: "Rs. 4500"
      },
      {
        title: "Marketing",
        description: "Learn the key concepts of digital and traditional marketing strategies.",
        price: "Rs. 4200"
      }
    ],
    "Statistics & Data Science": [
      {
        title: "Data Analysis with R",
        description: "Analyze and visualize data using R programming language.",
        price: "Rs. 4700"
      },
      {
        title: "Machine Learning Basics",
        description: "Introduction to ML concepts and building basic predictive models.",
        price: "Rs. 5800"
      },
      {
        title: "Probability & Statistics",
        description: "Learn the mathematical foundations for data science.",
        price: "Rs. 4900"
      }
    ]
  };

  
  courses["Latest Course"] = adminCourses.map(course => ({
    title: course.name, 
    description: course.description,
    price: `Rs. ${course.price}`
  }));

  const categories = Object.entries(courses);
  const leftCategories = categories.slice(0, Math.ceil(categories.length / 2));
  const rightCategories = categories.slice(Math.ceil(categories.length / 2));

  return (
    <div className="course-page">
      
      <header className="navbar">
        <div className="logo-section">
          <img src="logo.png" alt="eCampus Logo" className="logo" />
          <span className="brand-name">eCampus</span>
        </div>
        <nav className="nav-links">
          <a href="#" onClick={() => navigate("/home")}>Home</a>
          <a href="#" onClick={() => navigate("/about")}>About Us</a>
          <a href="#" onClick={goToCourses}>Courses</a>
          <a href="#" onClick={() => navigate("/dashboard")}>Dashboard</a> 
        </nav>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </header>

      <div className="course-content">
        <div className="course-columns">
          {[leftCategories, rightCategories].map((column, i) => (
            <div className="course-column" key={i}>
              {column.map(([category, courseList]) => (
                <div key={category}>
                  <h2 className="category-title">{category}</h2>
                  {courseList.map((course, idx) => (
                    <div className="course-box" key={idx}>
                      <h3 className="course-title">{course.title}</h3>
                      <p className="course-description">{course.description}</p>
                      <p className="course-price"><strong>Price:</strong> {course.price}</p>
                      
                      <button
                        className="register-btn"
                        onClick={() => navigate("/registation", { 
                          state: { 
                            courseName: course.title, 
                            coursePrice: course.price.replace("Rs. ", "")
                          } 
                        })}
                      >
                        Register
                      </button>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="course-image">
          <img src="images.jpg" alt="Books" />
          <p className="motivation-text">"Invest in yourself – education is the passport to a brighter future."</p>
        </div>
      </div>
    </div>
  );
};

export default Course;
