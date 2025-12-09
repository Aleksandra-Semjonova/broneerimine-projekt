const Broneering = require('../models/Broneering');
const Teenus = require('../models/Teenus');

// @desc    Get all bookings (admin) or user's bookings (client)
// @route   GET /api/broneeringud
// @access  Private
exports.getBroneeringud = async (req, res) => {
  try {
    let query;
    
    // If admin, get all bookings, otherwise only user's bookings
    if (req.user.roll === 'admin') {
      query = Broneering.find();
    } else {
      query = Broneering.find({ kasutaja: req.user.id });
    }
    
    const broneeringud = await query
      .populate('teenus', 'nimi kestus hind')
      .populate('kasutaja', 'nimi email telefon')
      .sort({ kuupäev: -1, algusaeg: -1 });
    
    res.json({
      success: true,
      count: broneeringud.length,
      data: broneeringud
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

// @desc    Get single booking
// @route   GET /api/broneeringud/:id
// @access  Private
exports.getBroneering = async (req, res) => {
  try {
    const broneering = await Broneering.findById(req.params.id)
      .populate('teenus', 'nimi kestus hind kirjeldus')
      .populate('kasutaja', 'nimi email telefon');
    
    if (!broneering) {
      return res.status(404).json({ 
        success: false, 
        message: 'Broneeringut ei leitud' 
      });
    }
    
    // Check ownership (unless admin)
    if (req.user.roll !== 'admin' && broneering.kasutaja._id.toString() !== req.user.id) {
      return res.status(403).json({ 
        success: false, 
        message: 'Juurdepääs keelatud' 
      });
    }
    
    res.json({
      success: true,
      data: broneering
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

// @desc    Create new booking
// @route   POST /api/broneeringud
// @access  Private
exports.createBroneering = async (req, res) => {
  try {
    const { teenus, kuupäev, algusaeg, märkused } = req.body;
    
    // Validate required fields
    if (!teenus) {
      return res.status(400).json({ 
        success: false, 
        message: 'Teenus on nõutud' 
      });
    }
    
    if (!kuupäev) {
      return res.status(400).json({ 
        success: false, 
        message: 'Kuupäev on nõutud' 
      });
    }
    
    if (!algusaeg) {
      return res.status(400).json({ 
        success: false, 
        message: 'Algusaeg on nõutud' 
      });
    }
    
    // Get service details
    const teenusData = await Teenus.findById(teenus);
    if (!teenusData) {
      return res.status(404).json({ 
        success: false, 
        message: 'Teenust ei leitud' 
      });
    }
    
    // Parse and validate date
    const bookingDate = new Date(kuupäev);
    if (isNaN(bookingDate.getTime())) {
      return res.status(400).json({ 
        success: false, 
        message: 'Vigane kuupäeva formaat' 
      });
    }
    bookingDate.setHours(0, 0, 0, 0);
    
    // Validate time format
    if (!algusaeg.match(/^([01]\d|2[0-3]):([0-5]\d)$/)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Vigane aja formaat (kasuta HH:MM)' 
      });
    }
    
    // Calculate end time
    const [hours, minutes] = algusaeg.split(':');
    const startMinutes = parseInt(hours) * 60 + parseInt(minutes);
    const endMinutes = startMinutes + teenusData.kestus;
    const endHours = Math.floor(endMinutes / 60);
    const endMins = endMinutes % 60;
    const lõppaeg = `${String(endHours).padStart(2, '0')}:${String(endMins).padStart(2, '0')}`;
    
    // Check if time slot is available
    const existingBookings = await Broneering.find({
      kuupäev: bookingDate,
      staatus: { $in: ['ootel', 'kinnitatud'] }
    });
    
    // Check for overlapping bookings
    for (let booking of existingBookings) {
      const existingStart = booking.algusaeg;
      const existingEnd = booking.lõppaeg;
      
      if (
        (algusaeg >= existingStart && algusaeg < existingEnd) ||
        (lõppaeg > existingStart && lõppaeg <= existingEnd) ||
        (algusaeg <= existingStart && lõppaeg >= existingEnd)
      ) {
        return res.status(400).json({ 
          success: false, 
          message: 'See ajavahemik on juba broneeritud' 
        });
      }
    }
    
    // Create booking
    const broneering = await Broneering.create({
      kasutaja: req.user.id,
      teenus,
      kuupäev: bookingDate,
      algusaeg,
      lõppaeg,
      märkused: märkused || ''
    });
    
    const populatedBroneering = await Broneering.findById(broneering._id)
      .populate('teenus', 'nimi kestus hind')
      .populate('kasutaja', 'nimi email telefon');
    
    res.status(201).json({
      success: true,
      data: populatedBroneering
    });
  } catch (error) {
    res.status(400).json({ 
      success: false, 
      message: error.message 
    });
  }
};

// @desc    Update booking
// @route   PUT /api/broneeringud/:id
// @access  Private
exports.updateBroneering = async (req, res) => {
  try {
    let broneering = await Broneering.findById(req.params.id);
    
    if (!broneering) {
      return res.status(404).json({ 
        success: false, 
        message: 'Broneeringut ei leitud' 
      });
    }
    
    // Check ownership (unless admin)
    if (req.user.roll !== 'admin' && broneering.kasutaja.toString() !== req.user.id) {
      return res.status(403).json({ 
        success: false, 
        message: 'Juurdepääs keelatud' 
      });
    }
    
    // Check 24-hour rule for clients
    if (req.user.roll !== 'admin' && !broneering.canBeCancelled()) {
      return res.status(400).json({ 
        success: false, 
        message: 'Broneeringut saab muuta ainult 24 tundi enne algust' 
      });
    }
    
    broneering = await Broneering.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    }).populate('teenus', 'nimi kestus hind')
      .populate('kasutaja', 'nimi email telefon');
    
    res.json({
      success: true,
      data: broneering
    });
  } catch (error) {
    res.status(400).json({ 
      success: false, 
      message: error.message 
    });
  }
};

// @desc    Cancel booking
// @route   DELETE /api/broneeringud/:id
// @access  Private
exports.cancelBroneering = async (req, res) => {
  try {
    const broneering = await Broneering.findById(req.params.id);
    
    if (!broneering) {
      return res.status(404).json({ 
        success: false, 
        message: 'Broneeringut ei leitud' 
      });
    }
    
    // Check ownership (unless admin)
    if (req.user.roll !== 'admin' && broneering.kasutaja.toString() !== req.user.id) {
      return res.status(403).json({ 
        success: false, 
        message: 'Juurdepääs keelatud' 
      });
    }
    
    // Check 24-hour rule for clients
    if (req.user.roll !== 'admin' && !broneering.canBeCancelled()) {
      return res.status(400).json({ 
        success: false, 
        message: 'Broneeringut saab tühistada ainult 24 tundi enne algust' 
      });
    }
    
    broneering.staatus = 'tühistatud';
    await broneering.save();
    
    res.json({
      success: true,
      message: 'Broneering tühistatud'
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

// @desc    Get available time slots for a date
// @route   GET /api/broneeringud/vabad-ajad/:date
// @access  Public
exports.getVabadAjad = async (req, res) => {
  try {
    const { date } = req.params;
    const bookingDate = new Date(date);
    bookingDate.setHours(0, 0, 0, 0);
    
    // Get all bookings for that date
    const existingBookings = await Broneering.find({
      kuupäev: bookingDate,
      staatus: { $in: ['ootel', 'kinnitatud'] }
    }).select('algusaeg lõppaeg');
    
    // Working hours: 9:00 - 18:00
    const workStart = 9 * 60; // 540 minutes
    const workEnd = 18 * 60; // 1080 minutes
    const slotDuration = 30; // 30 minute slots
    
    const availableSlots = [];
    
    for (let time = workStart; time < workEnd; time += slotDuration) {
      const hours = Math.floor(time / 60);
      const minutes = time % 60;
      const timeSlot = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
      
      // Check if this slot overlaps with any booking
      const isAvailable = !existingBookings.some(booking => {
        const bookingStart = booking.algusaeg;
        const bookingEnd = booking.lõppaeg;
        return timeSlot >= bookingStart && timeSlot < bookingEnd;
      });
      
      if (isAvailable) {
        availableSlots.push(timeSlot);
      }
    }
    
    res.json({
      success: true,
      kuupäev: bookingDate,
      data: availableSlots
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};
