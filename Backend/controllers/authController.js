const bcrypt = require('bcryptjs');
const User = require('../models/User');

const signupUser = async (req, res) => {
  try {
    const { fullName, email, password } = req.body;
    if (!fullName || !email || !password) return res.status(400).json({ message: 'All fields required' });

    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: 'Email already exists' });

    const hashed = await bcrypt.hash(password, 10);
    const user = new User({ fullName, email, password: hashed });
    await user.save();

    return res.status(201).json({ message: 'User registered successfully' });
  } catch (err) {
    console.error('Signup error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Email and password required' });

    const user = await User.findOne({ email });
    if (!user) {
  return res.status(400).json({ message: 'User not found. Please register first.' });
}

const ok = await bcrypt.compare(password, user.password);
if (!ok) {
  return res.status(400).json({ message: 'Incorrect password' });
}


    
    return res.status(200).json({ message: 'Login successful', user: { id: user._id, fullName: user.fullName, email: user.email, role: user.role } });
  } catch (err) {
    console.error('Login error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
};

// Get all registered users (Admin view)
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password'); 
    return res.status(200).json(users);
  } catch (err) {
    console.error('Get users error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
};


module.exports = { signupUser, loginUser, getAllUsers };
