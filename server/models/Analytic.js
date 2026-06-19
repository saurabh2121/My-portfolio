const mongoose = require('mongoose');

const analyticSchema = new mongoose.Schema({
  metric: {
    type: String,
    required: true,
    enum: ['visitor', 'project_view', 'resume_download'],
  },
  targetId: {
    type: String,
    default: '', // can store project ID or description if needed
  },
  timestamp: {
    type: Date,
    default: Date.now,
  }
});

module.exports = mongoose.model('Analytic', analyticSchema);
