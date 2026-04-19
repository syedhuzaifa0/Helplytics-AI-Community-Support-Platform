const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const User = require('./models/User');
const HelpRequest = require('./models/HelpRequest');
const auth = require('./middleware/auth');
const { detectUrgency, suggestCategory, suggestTags } = require('./utils/ai');

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ Connected to MongoDB Atlas/Local'))
  .catch(err => console.error('❌ MongoDB Connection Error:', err));

// --- AUTH ROUTES ---

app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ msg: 'User already exists' });

    user = new User({ name, email, password, role });
    await user.save();

    const payload = { user: { id: user.id } };
    jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' }, (err, token) => {
      if (err) throw err;
      res.json({ token, user: { id: user.id, name, email, role } });
    });
  } catch (err) {
    console.error('Registration Error:', err.message);
    res.status(500).json({ msg: err.message || 'Server error' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: 'Invalid credentials' });

    const isMatch = await user.comparePassword(password);
    if (!isMatch) return res.status(400).json({ msg: 'Invalid credentials' });

    const payload = { user: { id: user.id } };
    jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' }, (err, token) => {
      if (err) throw err;
      res.json({ token, user: { id: user.id, name: user.name, email, role: user.role } });
    });
  } catch (err) {
    console.error('Login Error:', err.message);
    res.status(500).json({ msg: 'Server error' });
  }
});

app.get('/api/auth/user', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    res.json(user);
  } catch (err) {
    console.error('Get User Error:', err.message);
    res.status(500).json({ msg: 'Server error' });
  }
});

// --- REQUEST ROUTES ---

app.post('/api/requests', auth, async (req, res) => {
  try {
    const { title, description, location } = req.body;
    
    // AI ENHANCEMENT
    const urgency = detectUrgency(description);
    const category = suggestCategory(title, description);
    const tags = suggestTags(title, description);

    const newRequest = new HelpRequest({
      title,
      description,
      creator: req.user.id,
      location,
      urgency,
      category,
      tags
    });

    const request = await newRequest.save();
    res.json(request);
  } catch (err) {
    console.error('Create Request Error:', err.message);
    res.status(500).json({ msg: 'Server error' });
  }
});

app.get('/api/requests', async (req, res) => {
  try {
    const requests = await HelpRequest.find().populate('creator', 'name role trustScore').sort({ createdAt: -1 });
    res.json(requests);
  } catch (err) {
    console.error('Get Requests Error:', err.message);
    res.status(500).json({ msg: 'Server error' });
  }
});

app.get('/api/requests/:id', async (req, res) => {
  try {
    const request = await HelpRequest.findById(req.params.id)
      .populate('creator', 'name role trustScore skills')
      .populate('helper', 'name role');
    if (!request) return res.status(404).json({ msg: 'Request not found' });
    res.json(request);
  } catch (err) {
    console.error('Get Request Detail Error:', err.message);
    res.status(500).json({ msg: 'Server error' });
  }
});

// --- STATS / LEADERBOARD ---

app.get('/api/stats/leaderboard', async (req, res) => {
  try {
    const helpers = await User.find({ role: { $ne: 'need_help' } })
      .sort({ trustScore: -1 })
      .limit(10)
      .select('name trustScore badges contributions');
    res.json(helpers);
  } catch (err) {
    console.error('Leaderboard Error:', err.message);
    res.status(500).json({ msg: 'Server error' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
