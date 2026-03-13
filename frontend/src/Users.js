import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Users.css';

const Users = () => {
  const [students, setStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  // Navigation handlers
  const goToCourses = () => navigate('/courses');
  const goToRegistration = () => navigate('/registration');
  const goToDashboard = () => navigate('/admindash');
  const handleLogout = () => navigate('/login');

  // Fetch users from backend
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/auth/users');
        const data = await res.json();
        setStudents(data);
      } catch (error) {
        console.error('Error fetching users:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  // Filtered students
  const filteredStudents = students.filter((student) =>
    student.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      {/* Full-width Navbar */}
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

      {/* Dashboard content */}
      <div className="students-container">
        <h1>Registered Students</h1>

        <input
          type="text"
          placeholder="Search by full name or email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />

        {loading ? (
          <p>Loading...</p>
        ) : (
          <div className="table-container">
            <table className="students-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Full Name</th>
                  <th>Email</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.length > 0 ? (
                  filteredStudents.map((student, index) => (
                    <tr key={student._id}>
                      <td>{index + 1}</td>
                      <td>{student.fullName}</td>
                      <td>{student.email}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="3" className="no-data">No students found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
};

export default Users;
