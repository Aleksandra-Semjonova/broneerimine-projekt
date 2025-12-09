const User = require('../models/User');
const { generateToken } = require('../middleware/auth');

// @desc    Register new user
// @route   POST /api/auth/register
// @access  Public
exports.register = async (req, res) => {
  try {
    const { nimi, email, parool, telefon } = req.body;

    // Check if user exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ 
        success: false, 
        message: 'Kasutaja selle e-postiga on juba olemas' 
      });
    }

    // Create user
    const user = await User.create({
      nimi,
      email,
      parool,
      telefon
    });

    if (user) {
      res.status(201).json({
        success: true,
        data: {
          _id: user._id,
          nimi: user.nimi,
          email: user.email,
          telefon: user.telefon,
          roll: user.roll,
          token: generateToken(user._id)
        }
      });
    }
  } catch (error) {
    res.status(400).json({ 
      success: false, 
      message: error.message 
    });
  }
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
exports.login = async (req, res) => {
  try {
    const { email, parool } = req.body;

    // Validate email & password
    if (!email || !parool) {
      return res.status(400).json({ 
        success: false, 
        message: 'Palun sisesta e-post ja parool' 
      });
    }

    // Check for user
    const user = await User.findOne({ email }).select('+parool');
    if (!user) {
      return res.status(401).json({ 
        success: false, 
        message: 'Valed sisselogimisandmed' 
      });
    }

    // Check if password matches
    const isMatch = await user.matchPassword(parool);
    if (!isMatch) {
      return res.status(401).json({ 
        success: false, 
        message: 'Valed sisselogimisandmed' 
      });
    }

    res.json({
      success: true,
      data: {
        _id: user._id,
        nimi: user.nimi,
        email: user.email,
        telefon: user.telefon,
        roll: user.roll,
        token: generateToken(user._id)
      }
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

// @desc    Get current logged in user
// @route   GET /api/auth/me
// @access  Private
exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    
    res.json({
      success: true,
      data: user
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};
