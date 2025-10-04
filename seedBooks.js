const mongoose = require('mongoose');
const books = require('./seedBooks.json');
require('dotenv').config();

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: String, required: true },
  published_year: { type: Number },
  isbn: { type: String },
  copies_available: { type: Number, default: 1 },
  created_at: { type: Date, default: Date.now }
});

const Book = mongoose.model('Book', bookSchema);

async function seedBooks() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');
    
    await Book.deleteMany({});
    console.log('🗑️  Cleared existing books');
    
    await Book.insertMany(books);
    console.log(`✅ Successfully added ${books.length} books!`);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

seedBooks();