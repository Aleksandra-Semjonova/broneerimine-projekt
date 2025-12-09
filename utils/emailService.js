const nodemailer = require('nodemailer');

// Create reusable transporter
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

// Send booking confirmation email
exports.sendBookingConfirmation = async (userEmail, booking) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: userEmail,
      subject: 'Broneeringu kinnitus',
      html: `
        <h2>Teie broneering on kinnitatud!</h2>
        <p>Kuupäev: ${new Date(booking.kuupäev).toLocaleDateString('et-EE')}</p>
        <p>Kellaaeg: ${booking.algusaeg} - ${booking.lõppaeg}</p>
        <p>Teenus: ${booking.teenus.nimi}</p>
        <p>Hind: ${booking.teenus.hind}€</p>
        <br>
        <p>Meie aadress: Tallinn, Estonia</p>
        <p>Telefon: +372 XXXX XXXX</p>
        <p><i>Broneeringut on võimalik tühistada kuni 24 tundi enne broneeringu algust.</i></p>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log('Confirmation email sent to:', userEmail);
  } catch (error) {
    console.error('Error sending email:', error);
  }
};

// Send booking reminder
exports.sendBookingReminder = async (userEmail, booking) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: userEmail,
      subject: 'Meeldetuletus: Teie broneering homme',
      html: `
        <h2>Meeldetuletus!</h2>
        <p>Teil on homme broneering:</p>
        <p>Kuupäev: ${new Date(booking.kuupäev).toLocaleDateString('et-EE')}</p>
        <p>Kellaaeg: ${booking.algusaeg} - ${booking.lõppaeg}</p>
        <p>Teenus: ${booking.teenus.nimi}</p>
        <br>
        <p>Näeme homme!</p>
        <p>Meie aadress: Tallinn, Estonia</p>
        <p>Telefon: +372 XXXX XXXX</p>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log('Reminder email sent to:', userEmail);
  } catch (error) {
    console.error('Error sending reminder:', error);
  }
};

// Send cancellation email
exports.sendCancellationEmail = async (userEmail, booking) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: userEmail,
      subject: 'Broneering tühistatud',
      html: `
        <h2>Teie broneering on tühistatud</h2>
        <p>Järgnev broneering on tühistatud:</p>
        <p>Kuupäev: ${new Date(booking.kuupäev).toLocaleDateString('et-EE')}</p>
        <p>Kellaaeg: ${booking.algusaeg} - ${booking.lõppaeg}</p>
        <p>Teenus: ${booking.teenus.nimi}</p>
        <br>
        <p>Kui see oli viga, võite luua uue broneeringu.</p>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log('Cancellation email sent to:', userEmail);
  } catch (error) {
    console.error('Error sending cancellation email:', error);
  }
};
