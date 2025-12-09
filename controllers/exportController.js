const Broneering = require('../models/Broneering');
const Teenus = require('../models/Teenus');
const XMLHandler = require('../utils/xmlHandler');

const xmlHandler = new XMLHandler();

// @desc    Export services to XML
// @route   GET /api/export/teenused
// @access  Public
exports.exportTeenusedXML = async (req, res) => {
  try {
    const teenused = await Teenus.find({ aktiivne: true });
    const xml = xmlHandler.generateServicesXML(teenused);
    
    res.set('Content-Type', 'application/xml');
    res.set('Content-Disposition', 'attachment; filename="teenused.xml"');
    res.send(xml);
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

// @desc    Export bookings to XML
// @route   GET /api/export/broneeringud
// @access  Private/Admin
exports.exportBroneeringudXML = async (req, res) => {
  try {
    const broneeringud = await Broneering.find()
      .populate('kasutaja', 'nimi email telefon')
      .populate('teenus', 'nimi kestus hind');
    
    const xml = xmlHandler.generateBookingsXML(broneeringud);
    
    res.set('Content-Type', 'application/xml');
    res.set('Content-Disposition', 'attachment; filename="broneeringud.xml"');
    res.send(xml);
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

// @desc    Import services from XML (demo)
// @route   POST /api/export/import-teenused
// @access  Private/Admin
exports.importTeenusedXML = async (req, res) => {
  try {
    const xmlData = xmlHandler.readXMLFile();
    
    if (!xmlData) {
      return res.status(400).json({
        success: false,
        message: 'XML faili ei leitud'
      });
    }
    
    const teenused = xmlHandler.parseTeenusList(xmlData);
    
    res.json({
      success: true,
      message: `Leitud ${teenused.length} teenust XML failist`,
      data: teenused
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};
