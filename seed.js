require('dotenv').config();
const mongoose = require('mongoose');
const Idea = require('./models/idea'); 

const sampleIdeas = [
  // --- FRESH JUICE ---
  { 
    title: 'Apple Carrot Juice', 
    category: 'Fresh juice',
    description: 'light & refreshing',
    ingredients: ['apple', 'carrot'],
    preparation: 'Juice apple and carrot together.'
  },
  { 
    title: 'Green Morning Juice', 
    category: 'Fresh juice',
    description: 'fresh start',
    ingredients: ['spinach', 'apple', 'lemon', 'cucumber'],
    preparation: 'Juice spinach first, then add apple, lemon and cucumber.'
  },
  { 
    title: 'Citrus Boost', 
    category: 'Fresh juice',
    description: 'Energizing',
    ingredients: ['orange', 'grapefruit', 'ginger'],
    preparation: 'Juice orange, grapefruit and ginger together.'
  },
  
  // --- FROZEN DRINKS / SLUSH ---
  { 
    title: 'Berry Blast Slush', 
    category: 'Frozen drinks / slush',
    description: 'fresh berries',
    ingredients: ['strawberry', 'blueberry', 'ice'],
    preparation: 'Blend strawberry, blueberry and ice until smooth.'
  },
  { 
    title: 'Tropical Mango Freeze', 
    category: 'Frozen drinks / slush',
    description: 'tropical & creamy',
    ingredients: ['mango', 'pineapple', 'coconut water'],
    preparation: 'Blend mango, pineapple and coconut water until smooth.'
  },
  { 
    title: 'Watermelon Mint Cooler', 
    category: 'Frozen drinks / slush',
    description: 'light & minty',
    ingredients: ['watermelon', 'mint', 'ice'],
    preparation: 'Blend watermelon, mint and ice until smooth.'
  },

  // --- SIMPLE IDEAS ---
  { 
    title: 'Homemade Oat Milk', 
    category: 'Simple ideas',
    description: 'plant-based',
    ingredients: ['oats', 'water'],
    preparation: 'Blend oats with water and strain.'
  },
  { 
    title: 'Quick Banana Smoothie', 
    category: 'Simple ideas',
    description: 'quick breakfast',
    ingredients: ['banana', 'milk'],
    preparation: 'Blend banana and milk until smooth.'
  },
  { 
    title: 'Lemon Mint Drink', 
    category: 'Simple ideas',
    description: 'fresh & light',
    ingredients: ['lemon', 'mint', 'water', 'ice'],
    preparation: 'Blend lemon juice, mint, water and ice.'
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB for seeding...');
    await Idea.deleteMany();
    console.log('🧹 Cleared old data.');
    await Idea.insertMany(sampleIdeas);
    console.log('🌱 Successfully seeded the database with the new simple ideas!');
    mongoose.connection.close();
  } catch (error) {
    console.error('❌ Error seeding data:', error);
    process.exit(1);
  }
};

seedDatabase();