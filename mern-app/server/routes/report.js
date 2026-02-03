const express = require('express');
const Report = require('../models/Report');

const router = express.Router();

// Save summary to DB
router.post('/saveReport', async (req, res) => {
  try {
    const { filename, summary } = req.body;
    const report = new Report({ filename, summary });
    await report.save();
    res.json({ message: 'Report saved successfully', report });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Fetch all reports
router.get('/reports', async (req, res) => {
  try {
    const reports = await Report.find();
    res.json(reports);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
