const mongoose = require('mongoose');

const ideaSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  category: {
    type: String,
    required: true,
    // ONLY these three categories are allowed now
    enum: ['Fresh juice', 'Frozen drinks / slush', 'Simple ideas'] 
  },
  description: { type: String, required: true },
  ingredients: { type: [String], default: [] },
  preparation: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const Idea = mongoose.model('Idea', ideaSchema);
module.exports = Idea;