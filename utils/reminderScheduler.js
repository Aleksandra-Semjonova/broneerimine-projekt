const cron = require('node-cron');
const Broneering = require('../models/Broneering');
const { sendBookingReminder } = require('./emailService');

// Run every day at 10:00 AM
const scheduleReminders = () => {
  cron.schedule('0 10 * * *', async () => {
    console.log('Running booking reminder task...');
    
    try {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      tomorrow.setHours(0, 0, 0, 0);
      
      const dayAfterTomorrow = new Date(tomorrow);
      dayAfterTomorrow.setDate(dayAfterTomorrow.getDate() + 1);
      
      // Find bookings for tomorrow that haven't received a reminder
      const upcomingBookings = await Broneering.find({
        kuupäev: {
          $gte: tomorrow,
          $lt: dayAfterTomorrow
        },
        staatus: { $in: ['ootel', 'kinnitatud'] },
        meeldetuletus_saadetud: false
      })
      .populate('kasutaja', 'email nimi')
      .populate('teenus', 'nimi hind');
      
      console.log(`Found ${upcomingBookings.length} bookings to remind`);
      
      // Send reminders
      for (const booking of upcomingBookings) {
        try {
          await sendBookingReminder(booking.kasutaja.email, booking);
          
          // Mark reminder as sent
          booking.meeldetuletus_saadetud = true;
          await booking.save();
          
          console.log(`Reminder sent for booking ${booking._id}`);
        } catch (error) {
          console.error(`Failed to send reminder for booking ${booking._id}:`, error);
        }
      }
      
      console.log('Reminder task completed');
    } catch (error) {
      console.error('Error in reminder task:', error);
    }
  });
  
  console.log('Booking reminder scheduler initialized');
};

module.exports = scheduleReminders;
