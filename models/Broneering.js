const mongoose = require('mongoose');

const broneeringSchema = new mongoose.Schema({
  kasutaja: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  teenus: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Teenus',
    required: true
  },
  kuupäev: {
    type: Date,
    required: [true, 'Kuupäev on nõutud']
  },
  algusaeg: {
    type: String,
    required: [true, 'Algusaeg on nõutud'],
    match: [/^([01]\d|2[0-3]):([0-5]\d)$/, 'Palun sisesta aeg formaadis HH:MM']
  },
  lõppaeg: {
    type: String,
    required: true
  },
  staatus: {
    type: String,
    enum: ['ootel', 'kinnitatud', 'tühistatud', 'lõpetatud'],
    default: 'ootel'
  },
  märkused: {
    type: String,
    default: ''
  },
  meeldetuletus_saadetud: {
    type: Boolean,
    default: false
  },
  loodud: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Index for efficient queries
broneeringSchema.index({ kuupäev: 1, algusaeg: 1 });
broneeringSchema.index({ kasutaja: 1, staatus: 1 });

// Check if booking can be cancelled (24 hour rule)
broneeringSchema.methods.canBeCancelled = function() {
  const now = new Date();
  const bookingDateTime = new Date(this.kuupäev);
  const [hours, minutes] = this.algusaeg.split(':');
  bookingDateTime.setHours(parseInt(hours), parseInt(minutes), 0, 0);
  
  const hoursDifference = (bookingDateTime - now) / (1000 * 60 * 60);
  return hoursDifference >= 24;
};

module.exports = mongoose.model('Broneering', broneeringSchema);
