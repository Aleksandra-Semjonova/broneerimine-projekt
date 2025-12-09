const Teenus = require('../models/Teenus');

// @desc    Get all services
// @route   GET /api/teenused
// @access  Public
exports.getTeenused = async (req, res) => {
  try {
    const teenused = await Teenus.find({ aktiivne: true }).sort({ kategooria: 1, nimi: 1 });
    
    res.json({
      success: true,
      count: teenused.length,
      data: teenused
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

// @desc    Get single service
// @route   GET /api/teenused/:id
// @access  Public
exports.getTeenus = async (req, res) => {
  try {
    const teenus = await Teenus.findById(req.params.id);
    
    if (!teenus) {
      return res.status(404).json({ 
        success: false, 
        message: 'Teenust ei leitud' 
      });
    }
    
    res.json({
      success: true,
      data: teenus
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

// @desc    Create new service
// @route   POST /api/teenused
// @access  Private/Admin
exports.createTeenus = async (req, res) => {
  try {
    const teenus = await Teenus.create(req.body);
    
    res.status(201).json({
      success: true,
      data: teenus
    });
  } catch (error) {
    res.status(400).json({ 
      success: false, 
      message: error.message 
    });
  }
};

// @desc    Update service
// @route   PUT /api/teenused/:id
// @access  Private/Admin
exports.updateTeenus = async (req, res) => {
  try {
    const teenus = await Teenus.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    
    if (!teenus) {
      return res.status(404).json({ 
        success: false, 
        message: 'Teenust ei leitud' 
      });
    }
    
    res.json({
      success: true,
      data: teenus
    });
  } catch (error) {
    res.status(400).json({ 
      success: false, 
      message: error.message 
    });
  }
};

// @desc    Delete service
// @route   DELETE /api/teenused/:id
// @access  Private/Admin
exports.deleteTeenus = async (req, res) => {
  try {
    const teenus = await Teenus.findById(req.params.id);
    
    if (!teenus) {
      return res.status(404).json({ 
        success: false, 
        message: 'Teenust ei leitud' 
      });
    }
    
    // Soft delete - just mark as inactive
    teenus.aktiivne = false;
    await teenus.save();
    
    res.json({
      success: true,
      message: 'Teenus kustutatud'
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};
