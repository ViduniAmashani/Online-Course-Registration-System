import React, { useState } from "react";
import "./Registation.css";
import { useNavigate, useLocation } from "react-router-dom";

const Registation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { courseName: defaultCourseName, coursePrice: defaultCoursePrice } = location.state || {};

  const [formData, setFormData] = useState({
    firstName: "",
    middleName: "",
    lastName: "",
    day: "",
    month: "",
    year: "",
    gender: "",
    address1: "",
    address2: "",
    city: "",
    state: "",
    postalCode: "",
    email: "",
    mobile: "",
    phone: "",
    course: defaultCourseName || "", 
    price: defaultCoursePrice || "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const goToCourses = () => {
    navigate("/courses");
  };

  const handleLogout = () => {
    navigate("/login");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.firstName ||
      !formData.lastName ||
      !formData.gender ||
      !formData.address1 ||
      !formData.city ||
      !formData.state ||
      !formData.postalCode ||
      !formData.email ||
      !formData.mobile ||
      !formData.course
    ) {
      alert("⚠️ Please fill in all required fields before submitting.");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/registration", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (res.ok) {
        alert(data.message || "Registration successful!");
        setFormData({
          firstName: "",
          middleName: "",
          lastName: "",
          gender: "",
          address1: "",
          address2: "",
          city: "",
          state: "",
          postalCode: "",
          email: "",
          mobile: "",
          phone: "",
          course: "",
          price: "",
        });

        
        navigate("/payment", { state: { courseName: formData.course, coursePrice: formData.price } });
      } else {
        alert(data.error || "Something went wrong");
      }
    } catch (err) {
      console.error("Error:", err);
      alert("Server error");
    }
  };

  return (
    <>
      <header className="navbar">
        <div className="logo-section">
          <img src="logo.png" alt="eCampus Logo" className="logo" />
          <span className="brand-name">eCampus</span>
        </div>
        <nav className="nav-links">
          <a href="#" onClick={() => navigate("/home")}>Home</a>
          <a href="#" onClick={() => navigate("/about")}>About Us</a>
          <a href="#" onClick={goToCourses}>Courses</a>
          <a href="#">Registration</a>
        </nav>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </header>

      <div className="registration-container">
        <h2>Registration Form</h2>
        <p>Fill out the form carefully for registration</p>
        <form className="registration-form" onSubmit={handleSubmit}>
          <div className="form-section">
            <label>Student Name</label>
            <div className="input-group">
              <input type="text" name="firstName" value={formData.firstName} placeholder="First Name" onChange={handleChange} />
              <input type="text" name="middleName" value={formData.middleName} placeholder="Middle Name" onChange={handleChange} />
              <input type="text" name="lastName" value={formData.lastName} placeholder="Last Name" onChange={handleChange} />
            </div>
          </div>

          

          <div className="form-section">
            <label>Gender</label>
            <select name="gender" value={formData.gender} onChange={handleChange}>
              <option>Please Select</option>
              <option>Male</option>
              <option>Female</option>
            </select>
          </div>

          <div className="form-section">
            <label>Address</label>
            <input type="text" name="address1" value={formData.address1} placeholder="Street Address" onChange={handleChange} />
            <input type="text" name="address2" value={formData.address2} placeholder="Street Address Line 2" onChange={handleChange} />
            <div className="input-group">
              <input type="text" name="city" value={formData.city} placeholder="City" onChange={handleChange} />
              <input type="text" name="state" value={formData.state} placeholder="State / Province" onChange={handleChange} />
            </div>
            <input type="text" name="postalCode" value={formData.postalCode} placeholder="Postal / Zip Code" onChange={handleChange} />
          </div>

          <div className="form-section">
            <label>Student E-mail</label>
            <input type="email" name="email" value={formData.email} placeholder="ex: myname@example.com" onChange={handleChange} />
          </div>

          <div className="form-section">
            <label>Mobile Number</label>
            <input type="tel" name="mobile" value={formData.mobile} placeholder="(000) 000-0000" onChange={handleChange} />
          </div>

          <div className="form-section">
            <label>Phone Number</label>
            <input type="tel" name="phone" value={formData.phone} placeholder="(000) 000-0000" onChange={handleChange} />
          </div>

         
          <div className="form-section">
            <label>Course</label>
            <input type="text" name="course" value={formData.course} readOnly />
          </div>

          <button type="submit">Submit</button>
        </form>
      </div>
    </>
  );
};

export default Registation;
