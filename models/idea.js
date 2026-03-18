const mongoose = require('mongoose');

const ideaSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  category: {
    type: String,
    required: true,
    // UPDATED: Added your new category to the allowed list!
    enum: ['Fresh juice', 'Frozen drinks / slush', 'Kitchen inspiration', 'Plant care'] 
  },
  description: { type: String, required: true },
  ingredients: { type: [String], default: [] },
  preparation: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const Idea = mongoose.model('Idea', ideaSchema);
module.exports = Idea;