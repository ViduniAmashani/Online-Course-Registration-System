// Backend/models/Registration.js
const mongoose = require('mongoose');

const registrationSchema = new mongoose.Schema({
  firstName: String,
  middleName: String,
  lastName: String,
  gender: String,
  address1: String,
  address2: String,
  city: String,
  state: String,
  postalCode: String,
  email: String,
  mobile: String,
  phone: String,
  course: String,
  


  
});

module.exports = mongoose.model('Registration', registrationSchema);
