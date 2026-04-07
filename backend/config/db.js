const mongoose = require('mongoose');

module.exports = async () => {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/tourdb');
    console.log('Mongo connected');
  } catch {
    process.exit(1);
  }
};
