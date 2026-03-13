import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Payment.css";

const PaymentPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { courseName, coursePrice } = location.state || {}; 

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          courseName,
          coursePrice,
        }),
      });

      const data = await response.json();

      if (data.success) {
        alert(data.message);

        // ✅ Save registration for dashboard
       /*await fetch("http://localhost:5000/api/registration", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            firstName: formData.name,
            email: formData.email,
            course: courseName,
            paymentMethod: "Card",
            paymentStatus: "Paid",
            price: coursePrice,
          }),
        });*/
        

        
        navigate("/dashboard");
      } else {
        alert("Payment failed. Try again.");
      }
    } catch (error) {
      console.error(error);
      alert("Error connecting to server.");
    }
  };

  return (
    <div
      className="payment-page"
      style={{
        backgroundImage: "url('/payment2.jpeg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div className="payment-box">
        <h2>Course Payment</h2>
        <p>
          <strong>Course:</strong> {courseName}
        </p>
        <p>
          <strong>Amount:</strong> Rs. {coursePrice}
        </p>

        <form onSubmit={handleSubmit} className="payment-form">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="cardNumber"
            placeholder="Card Number"
            value={formData.cardNumber}
            onChange={handleChange}
            required
          />
          <div className="row">
            <input
              type="text"
              name="expiry"
              placeholder="MM/YY"
              value={formData.expiry}
              onChange={handleChange}
              required
            />
            <input
              type="password"
              name="cvv"
              placeholder="CVV"
              value={formData.cvv}
              onChange={handleChange}
              required
            />
          </div>
          <button type="submit" className="pay-btn">
            Pay Now
          </button>
        </form>
      </div>
    </div>
  );
};

export default PaymentPage;
