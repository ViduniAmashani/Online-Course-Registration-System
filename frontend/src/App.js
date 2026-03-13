import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./Login";
import SignUp from "./SignUp";
import Home from "./Home";
import Course from "./Course";
import Registation from "./Registation"; 
import AdminDash from "./AdminDash"; 
import AdminCourses from './AdminCourses';
import AboutUs from './AboutUs';
import Users from './Users';
import AdminLogin from './AdminLogin';
import Dashboard from "./Dashboard";
import Payment from "./Payment";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<SignUp />} />
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/courses" element={<Course />} />
        <Route path="/Registation" element={<Registation />} /> 
        <Route path="/adminDash" element={<AdminDash />} /> 
        <Route path="/admincourses" element={<AdminCourses />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/users" element={<Users />} />
        <Route path="/adminlogin" element={<AdminLogin />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/payment" element={<Payment />} />
      </Routes>
    </Router>
  );
}

export default App;
