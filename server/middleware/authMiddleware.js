const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'saurabh_yadav_jwt_secret_key_2026_portfolio');

      // Attempt to load from DB
      let user = null;
      try {
        user = await User.findById(decoded.id).select('-password');
      } catch (dbErr) {
        // DB might be offline, proceed to mock check
      }

      if (user) {
        req.user = user;
      } else if (decoded.id === 'mock_admin_id') {
        req.user = { id: 'mock_admin_id', name: 'Saurabh Yadav (Offline)', email: 'admin@saurabh.com' };
      } else {
        return res.status(401).json({ message: 'Not authorized, user not found' });
      }

      return next();
    } catch (error) {
      console.error(error);
      return res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }

  if (!token) {
    return res.status(401).json({ message: 'Not authorized, no token' });
  }
};

module.exports = { protect };
