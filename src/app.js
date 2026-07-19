require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();

const corsOptions = {
  origin: ['http://localhost:4200', 'http://127.0.0.1:4200'],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
};
app.use(cors(corsOptions));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const adminRoutes = require('./routes/admin');

app.use('/auth', authRoutes);
app.use('/users', userRoutes);
app.use('/admin', adminRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'JWT Auth Application API' });
});

app.use((req, res, next) => {
  res.status(404).json({ message: 'Route not found' });
});

app.use((err, req, res, next) => {
  console.error('Unhandled Error:', err.stack);
  res.status(err.status || 500).json({
    message: err.message || 'Internal Server Error',
    error: process.env.NODE_ENV === 'development' ? err : {}
  });
});

const initializeApp = async () => {
  const conn = require('./config/db');
  await conn();

  const User = require('./models/User');
  try {
    const count = await User.countDocuments();
    if (count === 0) {
      console.log('Database is empty. Seeding initial admin and users...');
      const seedUsers = [
        { name: 'System Admin', email: 'admin@example.com', password: 'Password123', role: 'Admin' },
        { name: 'Alice Johnson', email: 'alice@example.com', password: 'Password123', role: 'User' },
        { name: 'Bob Smith', email: 'bob@example.com', password: 'Password123', role: 'User' },
        { name: 'Charlie Brown', email: 'charlie@example.com', password: 'Password123', role: 'User' },
        { name: 'Diana Prince', email: 'diana@example.com', password: 'Password123', role: 'User' },
        { name: 'Ethan Hunt', email: 'ethan@example.com', password: 'Password123', role: 'User' },
        { name: 'Fiona Gallagher', email: 'fiona@example.com', password: 'Password123', role: 'User' },
        { name: 'George Clark', email: 'george@example.com', password: 'Password123', role: 'User' },
        { name: 'Hannah Abbott', email: 'hannah@example.com', password: 'Password123', role: 'User' }
      ];
      for (const u of seedUsers) {
        await User.create(u);
      }
      console.log('Database seeded successfully!');
    } else {
      console.log(`Database has ${count} existing users. Skipping auto-seed.`);
    }
  } catch (err) {
    console.error('Error during auto-seeding:', err.message);
  }

  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

initializeApp().catch(err => {
  console.error('Failed to initialize app:', err);
  process.exit(1);
});

module.exports = app; // For testing
