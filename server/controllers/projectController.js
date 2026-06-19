const Project = require('../models/Project');
const { mockProjects } = require('../config/mockData');
const mongoose = require('mongoose');

// Helper to check if database is online
const isDbOnline = () => mongoose.connection.readyState === 1;

// Get all projects
const getProjects = async (req, res) => {
  if (isDbOnline()) {
    try {
      const projects = await Project.find({}).sort({ createdAt: -1 });
      return res.json(projects);
    } catch (error) {
      console.error('Database fetch projects failed, using mock data:', error.message);
    }
  }
  return res.json(mockProjects);
};

// Create a project
const createProject = async (req, res) => {
  const { title, description, image, github, liveDemo, techStack, category, featured } = req.body;

  if (isDbOnline()) {
    try {
      const project = new Project({
        title,
        description,
        image,
        github,
        liveDemo,
        techStack,
        category,
        featured,
      });
      const createdProject = await project.save();
      return res.status(201).json(createdProject);
    } catch (error) {
      return res.status(400).json({ message: 'Error creating project in database', error: error.message });
    }
  }

  // Fallback memory mutation
  const newMock = {
    _id: 'mock_proj_' + Date.now(),
    title,
    description,
    image: image || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    github,
    liveDemo,
    techStack,
    category,
    featured: featured || false,
    createdAt: new Date()
  };
  mockProjects.unshift(newMock);
  return res.status(201).json(newMock);
};

// Update a project
const updateProject = async (req, res) => {
  const { id } = req.params;
  const { title, description, image, github, liveDemo, techStack, category, featured } = req.body;

  if (isDbOnline()) {
    try {
      const project = await Project.findById(id);
      if (project) {
        project.title = title || project.title;
        project.description = description || project.description;
        project.image = image !== undefined ? image : project.image;
        project.github = github !== undefined ? github : project.github;
        project.liveDemo = liveDemo !== undefined ? liveDemo : project.liveDemo;
        project.techStack = techStack || project.techStack;
        project.category = category || project.category;
        project.featured = featured !== undefined ? featured : project.featured;

        const updatedProject = await project.save();
        return res.json(updatedProject);
      } else {
        return res.status(404).json({ message: 'Project not found' });
      }
    } catch (error) {
      return res.status(400).json({ message: 'Error updating project in database', error: error.message });
    }
  }

  // Fallback mock updates
  const index = mockProjects.findIndex(p => p._id === id);
  if (index !== -1) {
    mockProjects[index] = {
      ...mockProjects[index],
      title: title || mockProjects[index].title,
      description: description || mockProjects[index].description,
      image: image !== undefined ? image : mockProjects[index].image,
      github: github !== undefined ? github : mockProjects[index].github,
      liveDemo: liveDemo !== undefined ? liveDemo : mockProjects[index].liveDemo,
      techStack: techStack || mockProjects[index].techStack,
      category: category || mockProjects[index].category,
      featured: featured !== undefined ? featured : mockProjects[index].featured
    };
    return res.json(mockProjects[index]);
  }

  return res.status(404).json({ message: 'Mock Project not found' });
};

// Delete a project
const deleteProject = async (req, res) => {
  const { id } = req.params;

  if (isDbOnline()) {
    try {
      const result = await Project.findByIdAndDelete(id);
      if (result) {
        return res.json({ message: 'Project removed' });
      } else {
        return res.status(404).json({ message: 'Project not found' });
      }
    } catch (error) {
      return res.status(400).json({ message: 'Error deleting project', error: error.message });
    }
  }

  // Fallback mock delete
  const index = mockProjects.findIndex(p => p._id === id);
  if (index !== -1) {
    mockProjects.splice(index, 1);
    return res.json({ message: 'Mock Project removed' });
  }

  return res.status(404).json({ message: 'Mock Project not found' });
};

module.exports = {
  getProjects,
  createProject,
  updateProject,
  deleteProject,
};
