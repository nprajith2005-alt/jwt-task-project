require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./src/models/User');

const seedUsers = [
  {
    name: 'Admin',
    email: 'admin@example.com',
    password: 'Password123',
    role: 'Admin'
  },
  {
    name: 'Ajay',
    email: 'ajay@example.com',
    password: 'Password123',
    role: 'User'
  },
  {
    name: 'Adarsh',
    email: 'adarsh@example.com',
    password: 'Password123',
    role: 'User'
  },
  {
    name: 'akshay',
    email: 'akshay@example.com',
    password: 'Password123',
    role: 'User'
  },
  {
    name: 'vishnu',
    email: 'vishnu@example.com',
    password: 'Password123',
    role: 'User'
  },
  {
    name: 'thabsheer',
    email: 'thabsheer@example.com',
    password: 'Password123',
    role: 'User'
  },
  {
    name: 'nazeeh',
    email: 'nazeeh@example.com',
    password: 'Password123',
    role: 'User'
  },
  {
    name: 'nisha',
    email: 'nisha@example.com',
    password: 'Password123',
    role: 'User'
  },
  {
    name: 'linet',
    email: 'linet@example.com',
    password: 'Password123',
    role: 'User'
  }
];

const seedDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/jwt-auth-app';
    console.log(`Connecting to database: ${mongoUri}`);
    await mongoose.connect(mongoUri);
    console.log('Connected to database for seeding.');

    await User.deleteMany({});
    console.log('Cleared existing users.');

    for (const u of seedUsers) {
      await User.create(u);
      console.log(`Created user: ${u.name} (${u.role})`);
    }

    console.log('Database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error.message);
    process.exit(1);
  }
};

seedDB();
