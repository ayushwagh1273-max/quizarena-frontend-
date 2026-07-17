// Run once with: node seed.js
// Populates the "english" category with 10 questions (4 options each).
require('dotenv').config();
const mongoose = require('mongoose');
const Question = require('./models/Question');

const questions = [
  { category: 'english', questionText: "What is the synonym of 'Happy'?", options: ['Sad', 'Joyful', 'Angry', 'Excited'], correctAnswerIndex: 1 },
  { category: 'english', questionText: "Antonym of 'Big'?", options: ['Large', 'Huge', 'Small', 'Tiny'], correctAnswerIndex: 2 },
  { category: 'english', questionText: 'Correct spelling?', options: ['Recieve', 'Receive', 'Recive', 'Receeve'], correctAnswerIndex: 1 },
  { category: 'english', questionText: "Past tense of 'Go'?", options: ['Went', 'Gone', 'Going', 'Goed'], correctAnswerIndex: 0 },
  { category: 'english', questionText: 'She ____ to school everyday.', options: ['Go', 'Goes', 'Going', 'Went'], correctAnswerIndex: 1 },
  { category: 'english', questionText: "Plural of 'Child'?", options: ['Childs', 'Children', 'Childes', 'Childrens'], correctAnswerIndex: 1 },
  { category: 'english', questionText: "Opposite of 'Hot'?", options: ['Warm', 'Cold', 'Cool', 'Freezing'], correctAnswerIndex: 1 },
  { category: 'english', questionText: 'I have ____ apple.', options: ['A', 'An', 'The', 'Some'], correctAnswerIndex: 1 },
  { category: 'english', questionText: "Synonym of 'Fast'?", options: ['Slow', 'Quick', 'Lazy', 'Steady'], correctAnswerIndex: 1 },
  { category: 'english', questionText: '____ playing cricket.', options: ['Is', 'Are', 'Am', 'Was'], correctAnswerIndex: 1 },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    await Question.deleteMany({ category: 'english' });
    await Question.insertMany(questions);

    console.log(`✅ Seeded ${questions.length} english questions`);
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed failed:', err);
    process.exit(1);
  }
}

seed();
