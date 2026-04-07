const mongoose = require('mongoose');

const tourSchema = new mongoose.Schema({
  name: String,
  image: String,
  price: Number,
  location: String,
  days: Number,
  startDate: Date,
  maxGuests: Number,
  description: String,
});

module.exports = mongoose.model('Tour', tourSchema);
