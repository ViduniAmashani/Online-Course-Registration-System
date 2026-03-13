const express = require('express');
const router = express.Router();
const { signupUser, loginUser, getAllUsers } = require('../controllers/authController');

router.post('/signup', signupUser);
router.post('/login', loginUser);
// New route to fetch all users
router.get('/users', getAllUsers);


module.exports = router;
