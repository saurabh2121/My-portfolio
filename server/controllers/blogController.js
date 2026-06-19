const Blog = require('../models/Blog');
const { mockBlogs } = require('../config/mockData');
const mongoose = require('mongoose');

const isDbOnline = () => mongoose.connection.readyState === 1;

// Get all blogs
const getBlogs = async (req, res) => {
  if (isDbOnline()) {
    try {
      const blogs = await Blog.find({}).sort({ createdAt: -1 });
      return res.json(blogs);
    } catch (error) {
      console.error('Database fetch blogs failed, using mock data:', error.message);
    }
  }
  return res.json(mockBlogs);
};

// Get single blog
const getBlogById = async (req, res) => {
  const { id } = req.params;
  if (isDbOnline()) {
    try {
      const blog = await Blog.findById(id);
      if (blog) {
        return res.json(blog);
      }
    } catch (error) {
      console.error('Database fetch blog by ID failed, trying mock:', error.message);
    }
  }

  const mockBlog = mockBlogs.find(b => b._id === id);
  if (mockBlog) {
    return res.json(mockBlog);
  }
  return res.status(404).json({ message: 'Blog not found' });
};

// Create a blog
const createBlog = async (req, res) => {
  const { title, content, image, summary, tags } = req.body;

  if (isDbOnline()) {
    try {
      const blog = new Blog({
        title,
        content,
        image,
        summary,
        tags,
      });
      const createdBlog = await blog.save();
      return res.status(201).json(createdBlog);
    } catch (error) {
      return res.status(400).json({ message: 'Error creating blog in database', error: error.message });
    }
  }

  // Fallback
  const newMock = {
    _id: 'mock_blog_' + Date.now(),
    title,
    content,
    image: image || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    summary: summary || content.slice(0, 150) + '...',
    tags: tags || [],
    createdAt: new Date()
  };
  mockBlogs.unshift(newMock);
  return res.status(201).json(newMock);
};

// Update a blog
const updateBlog = async (req, res) => {
  const { id } = req.params;
  const { title, content, image, summary, tags } = req.body;

  if (isDbOnline()) {
    try {
      const blog = await Blog.findById(id);
      if (blog) {
        blog.title = title || blog.title;
        blog.content = content || blog.content;
        blog.image = image !== undefined ? image : blog.image;
        blog.summary = summary || blog.summary;
        blog.tags = tags || blog.tags;

        const updatedBlog = await blog.save();
        return res.json(updatedBlog);
      } else {
        return res.status(404).json({ message: 'Blog not found' });
      }
    } catch (error) {
      return res.status(400).json({ message: 'Error updating blog in database', error: error.message });
    }
  }

  // Fallback
  const index = mockBlogs.findIndex(b => b._id === id);
  if (index !== -1) {
    mockBlogs[index] = {
      ...mockBlogs[index],
      title: title || mockBlogs[index].title,
      content: content || mockBlogs[index].content,
      image: image !== undefined ? image : mockBlogs[index].image,
      summary: summary || mockBlogs[index].summary,
      tags: tags || mockBlogs[index].tags
    };
    return res.json(mockBlogs[index]);
  }
  return res.status(404).json({ message: 'Mock Blog not found' });
};

// Delete a blog
const deleteBlog = async (req, res) => {
  const { id } = req.params;

  if (isDbOnline()) {
    try {
      const result = await Blog.findByIdAndDelete(id);
      if (result) {
        return res.json({ message: 'Blog removed' });
      } else {
        return res.status(404).json({ message: 'Blog not found' });
      }
    } catch (error) {
      return res.status(400).json({ message: 'Error deleting blog', error: error.message });
    }
  }

  // Fallback
  const index = mockBlogs.findIndex(b => b._id === id);
  if (index !== -1) {
    mockBlogs.splice(index, 1);
    return res.json({ message: 'Mock Blog removed' });
  }
  return res.status(404).json({ message: 'Mock Blog not found' });
};

module.exports = {
  getBlogs,
  getBlogById,
  createBlog,
  updateBlog,
  deleteBlog,
};
