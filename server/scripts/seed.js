const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Project = require('../models/Project');
const Skill = require('../models/Skill');
const Blog = require('../models/Blog');

dotenv.config();

const { mockProjects, mockSkills, mockBlogs } = require('../config/mockData');

const seedData = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/portfolio');
    console.log(`Connected to database for seeding: ${conn.connection.host}`);

    // Clear collections
    await User.deleteMany();
    await Project.deleteMany();
    await Skill.deleteMany();
    await Blog.deleteMany();
    console.log('Cleared existing data.');

    // Admin User
    const adminUser = await User.create({
      name: 'Saurabh Yadav',
      email: 'admin@saurabh.com',
      password: 'admin123', // auto-hashed by User hook
    });
    console.log('Created Admin User:', adminUser.email);

    // Projects
    const projectsToInsert = mockProjects.map(({ _id, ...rest }) => rest);
    await Project.insertMany(projectsToInsert);
    console.log(`Seeded ${projectsToInsert.length} projects.`);

    // Skills
    const skillsToInsert = mockSkills.map(({ _id, ...rest }) => rest);
    await Skill.insertMany(skillsToInsert);
    console.log(`Seeded ${skillsToInsert.length} skills.`);

    // Blogs
    const blogsToInsert = mockBlogs.map(({ _id, ...rest }) => rest);
    await Blog.insertMany(blogsToInsert);
    console.log(`Seeded ${blogsToInsert.length} blogs.`);

    console.log('Seeding Completed Successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error.message);
    process.exit(1);
  }
};

seedData();
