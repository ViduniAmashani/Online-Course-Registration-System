const express = require('express');
const Registration = require('../models/Registration');
const router = express.Router();

// POST - save new registration
router.post('/', async (req, res) => {
  try {
    console.log("📥 Incoming Registration Data:", req.body); // Debug log

    // Check if request body is empty
    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({ error: 'No data received. Please fill in the form.' });
    }

    const newRegistration = new Registration(req.body);
    await newRegistration.save();

    res.status(201).json({ message: '✅ Registration successful!' });
  } catch (err) {
    console.error('❌ Error saving registration:', err.message);
    res.status(500).json({ error: 'Failed to save registration', details: err.message });
  }
});

// GET - get all registrations
router.get('/', async (req, res) => {
  try {
    const students = await Registration.find();
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE - remove a student by ID
router.delete('/:id', async (req, res) => {
  try {
    const deletedStudent = await Registration.findByIdAndDelete(req.params.id);
    if (!deletedStudent) {
      return res.status(404).json({ error: 'Student not found' });
    }
    res.json({ message: 'Student deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



module.exports = router;
