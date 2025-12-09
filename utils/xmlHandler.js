const fs = require('fs');
const path = require('path');

/**
 * XML Parser and Generator Utility
 * Ülesanne 1: XML fail
 * 
 * This utility demonstrates:
 * 1. Reading XML data
 * 2. Parsing XML to JSON
 * 3. Generating XML from data
 */

class XMLHandler {
  constructor() {
    this.xmlFilePath = path.join(__dirname, '../data/teenused.xml');
  }

  /**
   * Read XML file
   */
  readXMLFile() {
    try {
      const xmlData = fs.readFileSync(this.xmlFilePath, 'utf-8');
      console.log('✅ XML file read successfully');
      return xmlData;
    } catch (error) {
      console.error('❌ Error reading XML file:', error.message);
      return null;
    }
  }

  /**
   * Simple XML to JSON parser
   * Note: For production, use libraries like xml2js
   */
  parseTeenusList(xmlData) {
    const teenused = [];
    const teenusRegex = /<teenus[^>]*>([\s\S]*?)<\/teenus>/g;
    
    let match;
    while ((match = teenusRegex.exec(xmlData)) !== null) {
      const teenusContent = match[1];
      
      const teenus = {
        nimi: this.extractValue(teenusContent, 'nimi'),
        kirjeldus: this.extractValue(teenusContent, 'kirjeldus'),
        kestus: parseInt(this.extractValue(teenusContent, 'kestus')),
        hind: parseFloat(this.extractValue(teenusContent, 'hind')),
        töötaja: this.extractValue(teenusContent, 'töötaja')
      };
      
      teenused.push(teenus);
    }
    
    return teenused;
  }

  /**
   * Extract value from XML tag
   */
  extractValue(content, tagName) {
    const regex = new RegExp(`<${tagName}[^>]*>([^<]*)<\/${tagName}>`, 'i');
    const match = content.match(regex);
    return match ? match[1].trim() : '';
  }

  /**
   * Generate XML from services data
   */
  generateServicesXML(services) {
    let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
    xml += '<teenused>\n';
    
    services.forEach((service, index) => {
      xml += `  <teenus id="${index + 1}" kategooria="${service.kategooria}">\n`;
      xml += `    <nimi>${this.escapeXML(service.nimi)}</nimi>\n`;
      xml += `    <kirjeldus>${this.escapeXML(service.kirjeldus)}</kirjeldus>\n`;
      xml += `    <kestus ühik="minutit">${service.kestus}</kestus>\n`;
      xml += `    <hind ühik="EUR">${service.hind.toFixed(2)}</hind>\n`;
      xml += `  </teenus>\n`;
    });
    
    xml += '</teenused>';
    return xml;
  }

  /**
   * Generate XML from bookings data
   */
  generateBookingsXML(bookings) {
    let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
    xml += '<broneeringud>\n';
    
    bookings.forEach((booking, index) => {
      xml += `  <broneering id="${index + 1}">\n`;
      xml += `    <klient>\n`;
      xml += `      <nimi>${this.escapeXML(booking.kasutaja.nimi)}</nimi>\n`;
      xml += `      <email>${booking.kasutaja.email}</email>\n`;
      xml += `      <telefon>${booking.kasutaja.telefon}</telefon>\n`;
      xml += `    </klient>\n`;
      xml += `    <teenus>${this.escapeXML(booking.teenus.nimi)}</teenus>\n`;
      xml += `    <kuupäev>${new Date(booking.kuupäev).toISOString().split('T')[0]}</kuupäev>\n`;
      xml += `    <algusaeg>${booking.algusaeg}</algusaeg>\n`;
      xml += `    <lõppaeg>${booking.lõppaeg}</lõppaeg>\n`;
      xml += `    <staatus>${booking.staatus}</staatus>\n`;
      if (booking.märkused) {
        xml += `    <märkused>${this.escapeXML(booking.märkused)}</märkused>\n`;
      }
      xml += `  </broneering>\n`;
    });
    
    xml += '</broneeringud>';
    return xml;
  }

  /**
   * Escape special XML characters
   */
  escapeXML(str) {
    if (!str) return '';
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  }

  /**
   * Save XML to file
   */
  saveXMLToFile(xmlContent, filename) {
    try {
      const filePath = path.join(__dirname, '../data', filename);
      fs.writeFileSync(filePath, xmlContent, 'utf-8');
      console.log(`✅ XML saved to: ${filePath}`);
      return true;
    } catch (error) {
      console.error('❌ Error saving XML:', error.message);
      return false;
    }
  }

  /**
   * Convert JSON bookings to XML and save
   */
  async exportBookingsToXML(bookings) {
    const xml = this.generateBookingsXML(bookings);
    const filename = `broneeringud_${Date.now()}.xml`;
    return this.saveXMLToFile(xml, filename);
  }

  /**
   * Convert JSON services to XML and save
   */
  async exportServicesToXML(services) {
    const xml = this.generateServicesXML(services);
    const filename = `teenused_${Date.now()}.xml`;
    return this.saveXMLToFile(xml, filename);
  }

  /**
   * Demo function to show XML capabilities
   */
  demo() {
    console.log('\n📄 XML Handler Demo\n');
    console.log('==================\n');

    // Read XML file
    console.log('1. Reading XML file...');
    const xmlData = this.readXMLFile();
    
    if (xmlData) {
      console.log('   First 200 characters:');
      console.log('   ' + xmlData.substring(0, 200) + '...\n');

      // Parse services
      console.log('2. Parsing services from XML...');
      const teenused = this.parseTeenusList(xmlData);
      console.log(`   Found ${teenused.length} services`);
      console.log('   First service:', teenused[0], '\n');

      // Generate new XML
      console.log('3. Generating new XML from data...');
      const newXML = this.generateServicesXML(teenused.slice(0, 3));
      console.log('   Generated XML (first 300 chars):');
      console.log('   ' + newXML.substring(0, 300) + '...\n');
    }

    console.log('==================\n');
  }
}

// Export for use in other files
module.exports = XMLHandler;

// Run demo if executed directly
if (require.main === module) {
  const handler = new XMLHandler();
  handler.demo();
}
