import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './AdminCourses.css';

const AdminCourses = () => {
  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState({ name: '', description: '', price: '' });
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  const navigate = useNavigate();

  // Navigation handlers
  const goToDashboard = () => navigate('/admindash');
  const goToCourses = () => navigate('/courses');
  const goToRegistration = () => navigate('/registration');
  const handleLogout = () => navigate('/');

  // Fetch courses from backend
  const fetchCourses = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/courses');
      const data = await res.json();
      setCourses(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Error fetching courses:', err);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setForm({ name: '', description: '', price: '' });
    setSelectedCourse(null);
    setIsEditing(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        name: form.name,
        description: form.description,
        price: form.price === '' ? '' : Number(form.price),
      };

      const res = await fetch('http://localhost:5000/api/courses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || 'Error adding course');
      }

      await fetchCourses();
      resetForm();
    } catch (err) {
      console.error('Error adding course:', err);
      alert(err.message);
    }
  };

  const handleUpdateCourse = async (e) => {
    e.preventDefault();
    if (!selectedCourse) return;

    try {
      const payload = {
        name: form.name,
        description: form.description,
        price: form.price === '' ? '' : Number(form.price),
      };

      const res = await fetch(`http://localhost:5000/api/courses/${selectedCourse._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || 'Error updating course');
      }

      await fetchCourses();
      resetForm();
    } catch (err) {
      console.error('Error updating course:', err);
      alert(err.message);
    }
  };

  const handleEditCourse = (course) => {
    setForm({
      name: course.name || '',
      description: course.description || '',
      price: course.price !== undefined && course.price !== null ? String(course.price) : '',
    });
    setSelectedCourse(course);
    setIsEditing(true);
  };

  const handleDeleteCourse = async (courseId) => {
    if (!window.confirm('Are you sure you want to delete this course?')) return;

    try {
      const res = await fetch(`http://localhost:5000/api/courses/${courseId}`, {
        method: 'DELETE',
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || 'Error deleting course');
      }

      setCourses((prev) => prev.filter((c) => c._id !== courseId));
      if (selectedCourse && selectedCourse._id === courseId) {
        resetForm();
      }
    } catch (err) {
      console.error('Error deleting course:', err);
      alert(err.message);
    }
  };

  const handleViewStudents = (courseId) => {
    const course = courses.find((c) => c._id === courseId);
    setSelectedCourse(course || null);
  };

  return (
    <div className="admin-course-container">
      {/* Navbar */}
      <header className="navbar">
        <div className="logo-section">
          <img src="logo.png" alt="eCampus Logo" className="logo" />
          <span className="brand-name">eCampus</span>
        </div>
        <nav className="nav-links">
          <a href="#" onClick={() => navigate("/home")}>Home</a>
          <a href="#" onClick={() => navigate("/about")}>About Us</a>
          <a href="#" onClick={goToCourses}>Courses</a>
          <a href="#" onClick={goToRegistration}>Registration</a>
          <a href="#" onClick={goToDashboard}>Dashboard</a>
        </nav>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </header>

      
      <h2>Course Management</h2>

      
      <form className="course-form" onSubmit={isEditing ? handleUpdateCourse : handleSubmit}>
        <input
          name="name"
          placeholder="Course Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <textarea
          name="description"
          placeholder="Course Description"
          value={form.description}
          onChange={handleChange}
          required
        />
        <input
          name="price"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
          required
        />
        <button type="submit">{isEditing ? 'Update Course' : 'Add Course'}</button>
        {isEditing && (
          <button
            type="button"
            style={{ marginLeft: '10px', backgroundColor: '#6c757d', color: 'white' }}
            onClick={resetForm}
          >
            Cancel
          </button>
        )}
      </form>

      
      <h3>Course List</h3>
      <table className="course-table">
        <thead>
          <tr>
            <th>Name</th><th>Description</th><th>Price</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {courses.map((course) => (
            <tr key={course._id}>
              <td>{course.name}</td>
              <td>{course.description}</td>
              <td>{course.price}</td>
              <td>
                <button
                  onClick={() => handleViewStudents(course._id)}
                  style={{ backgroundColor: ' #7a9e7e', color: 'white', border: 'none', padding: '5px 10px' }}
                >
                  View Students
                </button>
                <button
                  onClick={() => handleEditCourse(course)}
                  style={{ marginLeft: '10px', backgroundColor: '#ffc107' }}
                  disabled={isEditing && selectedCourse && selectedCourse._id === course._id}
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDeleteCourse(course._id)}
                  style={{ marginLeft: '10px', backgroundColor: '#dc3545', color: 'white' }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      
      {selectedCourse && selectedCourse.students && (
        <div className="students-section">
          <h4>Students Registered in: {selectedCourse.name}</h4>
          {selectedCourse.students.length > 0 ? (
            <ul>
              {selectedCourse.students.map((student, idx) => (
                <li key={idx}>{student.name}</li>
              ))}
            </ul>
          ) : (
            <p>No students registered yet.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default AdminCourses;
