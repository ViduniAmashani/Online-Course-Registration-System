import React, { useEffect, useState } from 'react';
import './AdminDash.css';
import { useNavigate } from 'react-router-dom';

const AdminDash = () => {
  const [students, setStudents] = useState([]);
  const navigate = useNavigate();

  // Fetch all students
  const fetchStudents = () => {
    fetch('http://localhost:5000/api/registration')
      .then(res => res.json())
      .then(data => setStudents(data))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Delete student by ID
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) return;

    try {
      const res = await fetch(`http://localhost:5000/api/registration/${id}`, {
        method: "DELETE"
      });

      if (res.ok) {
        alert("Student deleted successfully!");
        fetchStudents(); // refresh list
      } else {
        const data = await res.json();
        alert(data.error || "Failed to delete student");
      }
    } catch (err) {
      console.error("Error deleting student:", err);
    }
  };

  return (
    <div className="admin-container">
      <div className="sidebar">
        <div className="admin-info">
          <div className="admin-icon"></div>
          <p>Hello, Admin</p>
        </div>
        <nav>
          <ul>
            <li onClick={() => navigate('/admindash')}>Dashboard</li>
            <li onClick={() => navigate('/users')}>Users</li>
            <li onClick={() => navigate('/admincourses')}>Courses</li>
            <li onClick={() => navigate('/home')}>Home</li>
            <li onClick={() => navigate('/courses')}>Courses (Public)</li>
            <li onClick={() => navigate('/registation')}>Registation</li>
            <li onClick={() => navigate('/about')}>About Us</li>
          </ul>
        </nav>
      </div>

      <div className="content">
        <h2>Registered Students</h2>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              
              <th>Gender</th>
              <th>Address</th>
              <th>Email</th>
              <th>Mobile</th>
              <th>Phone</th>
              <th>Course</th>
              
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s, i) => (
              <tr key={i}>
                <td>{`${s.firstName} ${s.middleName} ${s.lastName}`}</td>
                
                <td>{s.gender}</td>
                <td>{`${s.address1}, ${s.address2}, ${s.city}, ${s.state} - ${s.postalCode}`}</td>
                <td>{s.email}</td>
                <td>{s.mobile}</td>
                <td>{s.phone}</td>
                <td>{s.course}</td>
                
                <td>
                  <button 
                    style={{ background: "red", color: "white", padding: "5px 10px", border: "none", cursor: "pointer" }}
                    onClick={() => handleDelete(s._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDash;
