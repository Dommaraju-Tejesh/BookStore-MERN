require('dotenv').config();
const connectDB = require('./config/db');
const Book = require('./models/Book');

const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/bookstore';

const seed = async () => {
  await connectDB(mongoURI);
  await Book.deleteMany({});
  const books = [
    { title: 'Java', author: 'Ark', description: 'Best Book for learning Programming', publisherYear: 2024 },
    { title: 'Python', author: 'Ark', description: 'Best Book for learning Programming', publisherYear: 2024 },
    { title: 'Html5', author: 'Ark', description: 'Best Book for learning Programming', publisherYear: 2024 }
  ];
  await Book.insertMany(books);
  console.log('Seeded sample books');
  process.exit(0);
};

seed();
