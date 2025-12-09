const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  nimi: {
    type: String,
    required: [true, 'Palun sisesta nimi'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Palun sisesta e-posti aadress'],
    unique: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, 'Palun sisesta korrektne e-posti aadress']
  },
  parool: {
    type: String,
    required: [true, 'Palun sisesta parool'],
    minlength: [6, 'Parool peab olema vähemalt 6 tähemärki pikk'],
    select: false
  },
  telefon: {
    type: String,
    required: [true, 'Palun sisesta telefoninumber']
  },
  roll: {
    type: String,
    enum: ['klient', 'admin'],
    default: 'klient'
  },
  loodud: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('parool')) {
    next();
  }
  
  const salt = await bcrypt.genSalt(10);
  this.parool = await bcrypt.hash(this.parool, salt);
});

// Compare password method
userSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.parool);
};

module.exports = mongoose.model('User', userSchema);
