require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const booksRoute = require('./routes/books');

const app = express();
app.use(cors());
app.use(express.json());

// Connect DB
const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/bookstore';
connectDB(mongoURI);

// routes
app.use('/books', booksRoute);

// health
app.get('/', (req, res) => res.send({ success: true, message: 'Bookstore API running' }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
