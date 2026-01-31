const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const app = express();

const PORT = process.env.PORT || 4000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/travel_blog';

const uploadsDir = path.join(__dirname, 'uploads');
const frontendDist = path.join(__dirname, '..', 'frontend', 'dist');

if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
  console.log('📁 Created uploads directory');
}

app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(uploadsDir));

// API routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/blogs', require('./routes/blogs'));

app.get('/api/test', (req, res) => {
  res.json({ message: 'API working!', timestamp: new Date() });
});

// Serve frontend build from one app (single port)
if (fs.existsSync(frontendDist)) {
  app.use(express.static(frontendDist, { fallthrough: true }));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api') || req.path.startsWith('/uploads')) return next();
    res.sendFile(path.join(frontendDist, 'index.html'), (err) => err && next(err));
  });
  console.log('📂 Serving frontend from build');
} else {
  app.get('/', (req, res) => {
    res.json({ message: 'API only. Run: cd frontend && npm run build, then restart.' });
  });
}

// MongoDB connection then start server
const connectDB = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');
  } catch (err) {
    console.error('❌ MongoDB connection failed:', err.message);
    console.error('   Use local MongoDB or set MONGODB_URI in .env');
    process.exit(1);
  }
};

(async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📡 API: http://localhost:${PORT}/api`);
  });
})();