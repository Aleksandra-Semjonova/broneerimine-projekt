const mongoose = require('mongoose');

const teenusSchema = new mongoose.Schema({
  nimi: {
    type: String,
    required: [true, 'Teenuse nimi on nõutud'],
    trim: true
  },
  kirjeldus: {
    type: String,
    required: [true, 'Teenuse kirjeldus on nõutud']
  },
  kestus: {
    type: Number,
    required: [true, 'Teenuse kestus (minutites) on nõutud'],
    min: [15, 'Teenuse kestus peab olema vähemalt 15 minutit']
  },
  hind: {
    type: Number,
    required: [true, 'Teenuse hind on nõutud'],
    min: [0, 'Hind ei saa olla negatiivne']
  },
  kategooria: {
    type: String,
    required: true,
    enum: ['juuksur', 'kosmeetika', 'maniküür', 'pediküür', 'massaaž', 'muu']
  },
  aktiivne: {
    type: Boolean,
    default: true
  },
  loodud: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Teenus', teenusSchema);
