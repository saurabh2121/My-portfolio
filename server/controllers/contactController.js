const Contact = require('../models/Contact');
const { mockContacts } = require('../config/mockData');
const mongoose = require('mongoose');

const isDbOnline = () => mongoose.connection.readyState === 1;

// Get all contacts
const getContacts = async (req, res) => {
  if (isDbOnline()) {
    try {
      const contacts = await Contact.find({}).sort({ createdAt: -1 });
      return res.json(contacts);
    } catch (error) {
      console.error('Database fetch contacts failed, using mock data:', error.message);
    }
  }
  return res.json(mockContacts);
};

// Create a contact entry (Send message)
const createContact = async (req, res) => {
  const { name, email, subject, message } = req.body;

  if (isDbOnline()) {
    try {
      const contact = new Contact({
        name,
        email,
        subject,
        message,
      });
      const createdContact = await contact.save();
      return res.status(201).json(createdContact);
    } catch (error) {
      return res.status(400).json({ message: 'Error saving message to database', error: error.message });
    }
  }

  // Fallback
  const newMock = {
    _id: 'mock_contact_' + Date.now(),
    name,
    email,
    subject,
    message,
    createdAt: new Date()
  };
  mockContacts.unshift(newMock);
  return res.status(201).json(newMock);
};

// Delete a contact entry (Delete message)
const deleteContact = async (req, res) => {
  const { id } = req.params;

  if (isDbOnline()) {
    try {
      const result = await Contact.findByIdAndDelete(id);
      if (result) {
        return res.json({ message: 'Message removed' });
      } else {
        return res.status(404).json({ message: 'Message not found' });
      }
    } catch (error) {
      return res.status(400).json({ message: 'Error deleting message', error: error.message });
    }
  }

  // Fallback
  const index = mockContacts.findIndex(c => c._id === id);
  if (index !== -1) {
    mockContacts.splice(index, 1);
    return res.json({ message: 'Mock Message removed' });
  }
  return res.status(404).json({ message: 'Mock Message not found' });
};

module.exports = {
  getContacts,
  createContact,
  deleteContact,
};
