const express = require('express');
const router = express.Router();
const { getAnalytics, logMetric } = require('../controllers/analyticsController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .get(protect, getAnalytics)
  .post(logMetric);

module.exports = router;
