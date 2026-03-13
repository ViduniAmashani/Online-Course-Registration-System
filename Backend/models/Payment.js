const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  courseName: { type: String, required: true },
  coursePrice: { type: Number, required: true },
  cardNumber: { type: String, required: true }, // normally you'd hash/mask this
  expiry: { type: String, required: true },
  cvv: { type: String, required: true },
  paymentStatus: { type: String, default: "Paid" },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Payment", paymentSchema);
