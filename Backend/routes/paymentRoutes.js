const express = require("express");
const router = express.Router();
const Payment = require("../models/Payment");
const Registration = require("../models/Registration");

// POST - make payment
router.post("/", async (req, res) => {
  try {
    const { name, email, courseName, coursePrice, cardNumber, expiry, cvv } = req.body;

    if (!name || !email || !courseName || !coursePrice || !cardNumber || !expiry || !cvv) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    // Mask card number
    const maskedCardNumber = cardNumber.slice(-4);

    // Save payment details
    const payment = new Payment({
      name,
      email,
      courseName,
      coursePrice,
      cardNumber: maskedCardNumber,
      expiry,
      cvv: "***", // don't store real CVV
      paymentStatus: "Paid"
    });
    await payment.save();

    // ✅ Update existing registration with payment info
    const registration = await Registration.findOneAndUpdate(
      { email, course: courseName }, // find matching registration
      { 
        paymentMethod: "Card",
        paymentStatus: "Paid",
        price: coursePrice 
      },
      { new: true }
    );

    if (!registration) {
      return res.status(404).json({ success: false, message: "No registration found for this user & course" });
    }

    res.json({ success: true, message: "Payment successful and registration updated!" });

  } catch (err) {
    console.error("Payment Error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
});
// GET payments by email (user-specific)
router.get("/:email", async (req, res) => {
  try {
    const { email } = req.params;
    const payments = await Payment.find({ email });
    res.json(payments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


module.exports = router;
