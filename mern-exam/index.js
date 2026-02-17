require('dotenv').config();          // load .env into process.env
const express = require('express');
const mongoose = require('mongoose'); // we'll connect later when ready
const cors = require('cors');
const userRoutes = require('./routes/users')

const app = express();

// Built-in middleware to parse JSON bodies
app.use(express.json());

// Allow cross-origin requests (useful for frontend or Postman)
app.use(cors());

// Simple logger middleware (very small)
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.url}`);
  next();
});

app.use('/users', userRoutes);

// Basic root route — useful to verify server is up
app.get('/', (req, res) => {
  res.json({ ok: true, message: 'Server is running' });
});

// (Optional) Database connect — uncomment when you have MONGO_URI in .env
const uri = process.env.MONGO_URI;
mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));


// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));
