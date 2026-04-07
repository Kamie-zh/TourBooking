const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  tour: { type: mongoose.Schema.Types.ObjectId, ref: 'Tour' },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },

  customerName: String,
  customerEmail: String,
  customerPhone: String,

  numPeople: Number,
  totalPrice: Number,

  bookingStatus: {
    type: String,
    enum: ['booked', 'canceled'],
    default: 'booked',
  },

  paymentStatus: {
    type: String,
    enum: ['chua', 'da'],
    default: 'chua',
  },

  canceledAt: Date,
});

module.exports = mongoose.model('Booking', bookingSchema);
