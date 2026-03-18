require('dotenv').config();
const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']); // The firewall bypass

const mongoose = require('mongoose');
const Idea = require('./models/idea');

const sampleIdeas = [
  // --- FRESH JUICE ---
  { 
    title: 'Apple Carrot Juice', 
    category: 'Fresh juice',
    description: 'A sweet, earthy blend perfect for an afternoon lift.',
    ingredients: ['2 Apples', '3 Carrots', '1 inch Fresh Ginger'],
    preparation: 'Wash all ingredients. Chop the apples and carrots into smaller pieces. Peel the ginger. Process everything through your juicer and serve immediately over ice.'
  },
  { 
    title: 'Green Morning Juice', 
    category: 'Fresh juice',
    description: 'Start your day fresh with spinach, apple, and lemon.',
    ingredients: ['2 cups Spinach', '1 Green Apple', '1/2 Lemon (peeled)', '1/2 Cucumber'],
    preparation: 'Wash all produce thoroughly. Core the apple and cut the cucumber into spears. Juice the spinach first, followed by the lemon, cucumber, and apple. Stir well before serving.'
  },
  { 
    title: 'Citrus Boost', 
    category: 'Fresh juice',
    description: 'A refreshing mix of orange and grapefruit with a ginger kick.',
    ingredients: ['2 Oranges', '1 Grapefruit', '1/2 inch Fresh Ginger'],
    preparation: 'Peel the oranges and grapefruit, leaving some white pith for extra nutrients. Process through the juicer with the ginger. Serve chilled.'
  },
  
  // --- FROZEN DRINKS / SLUSH ---
  { 
    title: 'Berry Blast Slush', 
    category: 'Frozen drinks / slush',
    description: 'A freezing mix of strawberries, blueberries, and crushed ice.',
    ingredients: ['1 cup Frozen Strawberries', '1/2 cup Frozen Blueberries', '1 cup Crushed Ice', '1/4 cup Water or Apple Juice'],
    preparation: 'Add all ingredients into a high-speed blender. Pulse until the ice is completely crushed and the mixture reaches a thick, slushy consistency.'
  },
  { 
    title: 'Tropical Mango Freeze', 
    category: 'Frozen drinks / slush',
    description: 'Cool down with blended mango, pineapple, and coconut water.',
    ingredients: ['1 cup Frozen Mango chunks', '1/2 cup Pineapple chunks', '1/2 cup Coconut Water'],
    preparation: 'Combine the frozen mango, pineapple, and coconut water in the blender. Blend on high until smooth and creamy. Garnish with a slice of fresh pineapple.'
  },
  { 
    title: 'Watermelon Mint Cooler', 
    category: 'Frozen drinks / slush',
    description: 'Icy watermelon chunks blended with fresh mint leaves.',
    ingredients: ['2 cups Seedless Watermelon (cubed and frozen)', '5 Fresh Mint Leaves', '1 tbsp Lime Juice'],
    preparation: 'Place the frozen watermelon cubes, mint leaves, and lime juice in the blender. Blend until smooth. Add a splash of water if the mixture is too thick.'
  },

  // --- KITCHEN INSPIRATION ---
  { 
    title: 'Homemade Oat Milk', 
    category: 'Kitchen inspiration',
    description: 'Learn how to blend and strain your own creamy dairy alternative.',
    ingredients: ['1 cup Rolled Oats', '4 cups Ice Cold Water', '1 tsp Maple Syrup', 'Pinch of Salt'],
    preparation: 'Add oats, water, maple syrup, and salt to the blender. Blend on high for exactly 30-45 seconds (do not over-blend or it will get slimy). Strain through a fine mesh sieve or nut milk bag.'
  },
  { 
    title: 'Roasted Tomato Soup', 
    category: 'Kitchen inspiration',
    description: 'A quick, warm blended soup using roasted tomatoes and basil.',
    ingredients: ['2 lbs Tomatoes (halved)', '1 Onion (quartered)', '3 cloves Garlic', '2 tbsp Olive Oil', '1/4 cup Fresh Basil'],
    preparation: 'Roast tomatoes, onion, and garlic with olive oil at 400°F (200°C) for 40 minutes. Transfer to a blender, add fresh basil, and blend until completely smooth. Serve warm.'
  },
  { 
    title: 'Zesty Citrus Dressing', 
    category: 'Kitchen inspiration',
    description: 'Whisk up a quick vinaigrette with olive oil, lemon, and herbs.',
    ingredients: ['1/4 cup Olive Oil', '2 tbsp Lemon Juice', '1 tsp Dijon Mustard', '1 tsp Honey', 'Salt and Pepper to taste'],
    preparation: 'Add all ingredients into a small blender jar or food processor. Blend briefly until the dressing is emulsified and creamy. Store in an airtight container in the fridge.'
  },

  // --- PLANT CARE ---
  {
    title: 'Indoor Herb Garden Setup',
    category: 'Plant care',
    description: 'A beginner-friendly guide to growing your own fresh basil, mint, and cilantro.',
    ingredients: ['Small Terracotta Pots', 'Well-draining Potting Soil', 'Herb Seeds', 'Watering Can'],
    preparation: 'Fill pots with soil, leaving an inch at the top. Plant seeds according to packet depth. Place in a sunny, South-facing window. Water lightly whenever the top inch of soil feels dry.'
  },
  {
    title: 'Reviving a Drooping Pothos',
    category: 'Plant care',
    description: 'How to bring your thirsty trailing vines back to life.',
    ingredients: ['Drooping Pothos Plant', 'Large Bowl of Water', 'Liquid Houseplant Fertilizer'],
    preparation: 'Check the soil. If it is completely dry, place the entire pot into a bowl of water to bottom-water for 30 minutes. Let it drain thoroughly before hanging it back up.'
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB for seeding...');
    await Idea.deleteMany();
    console.log('🧹 Cleared old data.');
    await Idea.insertMany(sampleIdeas);
    console.log('🌱 Successfully seeded the database with 11 brilliant ideas!');
    mongoose.connection.close();
  } catch (error) {
    console.error('❌ Error seeding data:', error);
    process.exit(1);
  }
};

seedDatabase();