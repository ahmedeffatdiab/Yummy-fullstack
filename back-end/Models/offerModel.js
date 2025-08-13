const mongoose = require('mongoose');

const OfferSchema = new mongoose.Schema({
  duration: String,
  price: Number, 
  discount: String,
  description: String
});

module.exports = mongoose.model('Offer', OfferSchema);
