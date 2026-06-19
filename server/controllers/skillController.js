const Skill = require('../models/Skill');
const { mockSkills } = require('../config/mockData');
const mongoose = require('mongoose');

const isDbOnline = () => mongoose.connection.readyState === 1;

// Get all skills
const getSkills = async (req, res) => {
  if (isDbOnline()) {
    try {
      const skills = await Skill.find({});
      return res.json(skills);
    } catch (error) {
      console.error('Database fetch skills failed, using mock data:', error.message);
    }
  }
  return res.json(mockSkills);
};

// Create a skill
const createSkill = async (req, res) => {
  const { category, skill, percentage } = req.body;

  if (isDbOnline()) {
    try {
      const newSkill = new Skill({
        category,
        skill,
        percentage
      });
      const createdSkill = await newSkill.save();
      return res.status(201).json(createdSkill);
    } catch (error) {
      return res.status(400).json({ message: 'Error creating skill in database', error: error.message });
    }
  }

  // Fallback
  const newMock = {
    _id: 'mock_skill_' + Date.now(),
    category,
    skill,
    percentage: Number(percentage) || 50
  };
  mockSkills.push(newMock);
  return res.status(201).json(newMock);
};

// Update a skill
const updateSkill = async (req, res) => {
  const { id } = req.params;
  const { category, skill, percentage } = req.body;

  if (isDbOnline()) {
    try {
      const activeSkill = await Skill.findById(id);
      if (activeSkill) {
        activeSkill.category = category || activeSkill.category;
        activeSkill.skill = skill || activeSkill.skill;
        activeSkill.percentage = percentage !== undefined ? percentage : activeSkill.percentage;

        const updatedSkill = await activeSkill.save();
        return res.json(updatedSkill);
      } else {
        return res.status(404).json({ message: 'Skill not found' });
      }
    } catch (error) {
      return res.status(400).json({ message: 'Error updating skill in database', error: error.message });
    }
  }

  // Fallback
  const index = mockSkills.findIndex(s => s._id === id);
  if (index !== -1) {
    mockSkills[index] = {
      ...mockSkills[index],
      category: category || mockSkills[index].category,
      skill: skill || mockSkills[index].skill,
      percentage: percentage !== undefined ? Number(percentage) : mockSkills[index].percentage
    };
    return res.json(mockSkills[index]);
  }
  return res.status(404).json({ message: 'Mock Skill not found' });
};

// Delete a skill
const deleteSkill = async (req, res) => {
  const { id } = req.params;

  if (isDbOnline()) {
    try {
      const result = await Skill.findByIdAndDelete(id);
      if (result) {
        return res.json({ message: 'Skill removed' });
      } else {
        return res.status(404).json({ message: 'Skill not found' });
      }
    } catch (error) {
      return res.status(400).json({ message: 'Error deleting skill', error: error.message });
    }
  }

  // Fallback
  const index = mockSkills.findIndex(s => s._id === id);
  if (index !== -1) {
    mockSkills.splice(index, 1);
    return res.json({ message: 'Mock Skill removed' });
  }
  return res.status(404).json({ message: 'Mock Skill not found' });
};

module.exports = {
  getSkills,
  createSkill,
  updateSkill,
  deleteSkill
};
