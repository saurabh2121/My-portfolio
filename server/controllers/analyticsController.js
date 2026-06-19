const Analytic = require('../models/Analytic');
const { mockAnalytics } = require('../config/mockData');
const mongoose = require('mongoose');

const isDbOnline = () => mongoose.connection.readyState === 1;

// Get analytics stats summary
const getAnalytics = async (req, res) => {
  if (isDbOnline()) {
    try {
      const visitors = await Analytic.countDocuments({ metric: 'visitor' });
      const projectViews = await Analytic.countDocuments({ metric: 'project_view' });
      const resumeDownloads = await Analytic.countDocuments({ metric: 'resume_download' });

      // Aggregate page views over time (last 7 days)
      const last7Days = [];
      for (let i = 6; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        d.setHours(0, 0, 0, 0);
        
        const nextDay = new Date(d);
        nextDay.setDate(nextDay.getDate() + 1);

        const count = await Analytic.countDocuments({
          metric: 'visitor',
          timestamp: { $gte: d, $lt: nextDay }
        });

        last7Days.push({
          date: d.toLocaleDateString('en-US', { weekday: 'short', month: 'numeric', day: 'numeric' }),
          count
        });
      }

      return res.json({
        visitors,
        projectViews,
        resumeDownloads,
        chartData: last7Days
      });
    } catch (error) {
      console.error('Database fetch analytics failed, using mock data:', error.message);
    }
  }

  // Fallback using mockAnalytics array
  const visitors = mockAnalytics.filter(a => a.metric === 'visitor').length;
  const projectViews = mockAnalytics.filter(a => a.metric === 'project_view').length;
  const resumeDownloads = mockAnalytics.filter(a => a.metric === 'resume_download').length;

  const last7Days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    d.setHours(0, 0, 0, 0);

    const nextDay = new Date(d);
    nextDay.setDate(nextDay.getDate() + 1);

    const count = mockAnalytics.filter(a => 
      a.metric === 'visitor' && 
      new Date(a.timestamp) >= d && 
      new Date(a.timestamp) < nextDay
    ).length;

    last7Days.push({
      date: d.toLocaleDateString('en-US', { weekday: 'short', month: 'numeric', day: 'numeric' }),
      count
    });
  }

  return res.json({
    visitors,
    projectViews,
    resumeDownloads,
    chartData: last7Days
  });
};

// Log a metric
const logMetric = async (req, res) => {
  const { metric, targetId } = req.body;

  if (isDbOnline()) {
    try {
      const log = new Analytic({ metric, targetId });
      await log.save();
      return res.status(201).json({ success: true });
    } catch (error) {
      console.error('Error logging metric in database:', error.message);
    }
  }

  // Fallback
  mockAnalytics.push({
    _id: 'mock_an_' + Date.now(),
    metric,
    targetId: targetId || '',
    timestamp: new Date()
  });

  return res.status(201).json({ success: true, isMock: true });
};

module.exports = {
  getAnalytics,
  logMetric
};
