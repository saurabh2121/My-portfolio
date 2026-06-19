const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { mockUsers } = require('../config/mockData');
const mongoose = require('mongoose');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'saurabh_yadav_jwt_secret_key_2026_portfolio', {
    expiresIn: '30d',
  });
};

const loginUser = async (req, res) => {
  const { email, password } = req.body;
  const isDbConnected = mongoose.connection.readyState === 1;

  if (isDbConnected) {
    try {
      const user = await User.findOne({ email });
      if (user && (await user.matchPassword(password))) {
        return res.json({
          _id: user._id,
          name: user.name,
          email: user.email,
          token: generateToken(user._id),
        });
      }
    } catch (err) {
      console.error('Database login failed, falling back to mock login:', err.message);
    }
  }

  // Fallback to mock user
  const mockUser = mockUsers.find(u => u.email === email);
  if (mockUser && password === 'admin123') {
    return res.json({
      _id: mockUser._id,
      name: mockUser.name,
      email: mockUser.email,
      token: generateToken(mockUser._id),
      isMock: true
    });
  }

  return res.status(401).json({ message: 'Invalid email or password' });
};

const getMe = async (req, res) => {
  res.json(req.user);
};

module.exports = { loginUser, getMe };
