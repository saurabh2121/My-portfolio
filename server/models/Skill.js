const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema({
  category: {
    type: String,
    required: true,
    enum: ['Frontend', 'Backend', 'Programming', 'Tools', 'GATE Subjects'],
  },
  skill: {
    type: String,
    required: true,
    trim: true,
  },
  percentage: {
    type: Number,
    required: true,
    min: 0,
    max: 100,
  }
}, {
  timestamps: true,
});

module.exports = mongoose.model('Skill', skillSchema);
