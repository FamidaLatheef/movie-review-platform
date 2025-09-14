require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const Movie = require('./models/Movie');
const User = require('./models/User');

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to DB');

  // Remove existing (careful!)
  await Movie.deleteMany({});
  await User.deleteMany({});

  const movies = [
    { title: 'The Example', genre: ['Drama'], releaseYear: 2020, director: 'A Director', cast: ['Actor A','Actor B'], synopsis: 'Example movie', posterUrl: '' },
    { title: 'Another Movie', genre: ['Action'], releaseYear: 2022, director: 'Director B', cast: ['Actor X'], synopsis: 'Action movie', posterUrl: '' }
  ];

  await Movie.insertMany(movies);
  console.log('Inserted movies');

  const passwordHash = await bcrypt.hash('password123', 10);
  const admin = new User({ username: 'admin', email: 'admin@example.com', passwordHash, isAdmin: true });
  await admin.save();
  console.log('Created admin user -> email: admin@example.com password: password123');

  mongoose.disconnect();
  console.log('Done');
}

seed().catch(err => {
  console.error(err);
  mongoose.disconnect();
});
