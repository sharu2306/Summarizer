const express = require('express');
const axios = require('axios');
const cors = require('cors');
const mongoose = require('mongoose');
const multer = require('multer');
const FormData = require('form-data');
const fs = require('fs');

const app = express();
app.use(cors());
app.use(express.json());

// Multer setup
const upload = multer({ dest: 'uploads/' });

// Route to Flask summarizer
app.post('/api/summarize', upload.single('file'), async (req, res) => {
  try {
    const formData = new FormData();
    formData.append('file', fs.createReadStream(req.file.path));

    const response = await axios.post('http://localhost:5000/summarize', formData, {
      headers: formData.getHeaders()
    });

    res.json(response.data);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: error.message });
  }
});
