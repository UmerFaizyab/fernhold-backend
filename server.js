require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// Import your new Schema!
const Idea = require('./models/idea'); 

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors()); 
app.use(express.json()); 

// --- DATABASE CONNECTION ---
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ Successfully connected to MongoDB Atlas!'))
  .catch((error) => console.error('❌ MongoDB connection error:', error));

// --- ROUTES ---

// 1. Basic test route
app.get('/', (req, res) => {
  res.send('FERNHOLD Ecosystem API is running!');
});

// 2. THE NEW API ROUTE: Fetch ideas
app.get('/api/ideas', async (req, res) => {
  try {
    // Check if the frontend asked for a specific category (e.g., ?category=Fresh juice)
    const categoryQuery = req.query.category;
    
    let ideas;
    if (categoryQuery) {
      // Find only ideas that match the requested category
      ideas = await Idea.find({ category: categoryQuery });
    } else {
      // If no category is requested, return all ideas
      ideas = await Idea.find();
    }

    // Send the data back to the frontend as JSON
    res.status(200).json(ideas);
    
  } catch (error) {
    console.error('Error fetching ideas:', error);
    res.status(500).json({ message: 'Server error while fetching ideas' });
  }
});

// --- START SERVER ---
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});