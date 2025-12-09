require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Teenus = require('./models/Teenus');
const Broneering = require('./models/Broneering');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB Connected');
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    // Clear existing data
    await User.deleteMany({});
    await Teenus.deleteMany({});
    await Broneering.deleteMany({});
    
    console.log('Old data cleared');

    // Create admin user
    const admin = await User.create({
      nimi: 'Admin User',
      email: 'admin@salon.ee',
      parool: 'admin123',
      telefon: '+372 5555 0000',
      roll: 'admin'
    });

    console.log('Admin user created');

    // Create test clients
    const klient1 = await User.create({
      nimi: 'Maria Tamm',
      email: 'maria@test.ee',
      parool: 'test123',
      telefon: '+372 5555 1111',
      roll: 'klient'
    });

    const klient2 = await User.create({
      nimi: 'Kati Mägi',
      email: 'kati@test.ee',
      parool: 'test123',
      telefon: '+372 5555 2222',
      roll: 'klient'
    });

    console.log('Test clients created');

    // Create services
    const teenused = await Teenus.insertMany([
      {
        nimi: 'Juukselõikus naistele',
        kirjeldus: 'Professionaalne juukselõikus naistele, sisaldab juuste pesemist ja föönimist',
        kestus: 60,
        hind: 35,
        kategooria: 'juuksur'
      },
      {
        nimi: 'Juukselõikus meestele',
        kirjeldus: 'Klassikaline või moodne juukselõikus meestele',
        kestus: 30,
        hind: 25,
        kategooria: 'juuksur'
      },
      {
        nimi: 'Juuste värvimine',
        kirjeldus: 'Täielik juuste värvimine kvaliteetsete värvidega',
        kestus: 120,
        hind: 65,
        kategooria: 'juuksur'
      },
      {
        nimi: 'Näohooldus',
        kirjeldus: 'Klassikaline näohooldus, sisaldab puhastust, koorimist ja maski',
        kestus: 90,
        hind: 45,
        kategooria: 'kosmeetika'
      },
      {
        nimi: 'Maniküür',
        kirjeldus: 'Klassikaline maniküür koos lakiga',
        kestus: 60,
        hind: 30,
        kategooria: 'maniküür'
      },
      {
        nimi: 'Geellakk',
        kirjeldus: 'Püsimaniküür geelakiga, kestab kuni 3 nädalat',
        kestus: 75,
        hind: 40,
        kategooria: 'maniküür'
      },
      {
        nimi: 'Pediküür',
        kirjeldus: 'Täielik pediküür koos kõva naha eemaldamisega',
        kestus: 90,
        hind: 35,
        kategooria: 'pediküür'
      },
      {
        nimi: 'Selg-õla massaaž',
        kirjeldus: 'Lõõgastav selg ja õlgade massaaž',
        kestus: 45,
        hind: 35,
        kategooria: 'massaaž'
      },
      {
        nimi: 'Täiskeha massaaž',
        kirjeldus: 'Lõõgastav kogu keha massaaž',
        kestus: 90,
        hind: 60,
        kategooria: 'massaaž'
      },
      {
        nimi: 'Ripsmed ja kulmud',
        kirjeldus: 'Ripsmetevärvimine ja kulmude kujundamine',
        kestus: 45,
        hind: 25,
        kategooria: 'kosmeetika'
      }
    ]);

    console.log('Services created');

    // Create some test bookings
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0);

    const nextWeek = new Date();
    nextWeek.setDate(nextWeek.getDate() + 7);
    nextWeek.setHours(0, 0, 0, 0);

    await Broneering.insertMany([
      {
        kasutaja: klient1._id,
        teenus: teenused[0]._id, // Juukselõikus naistele
        kuupäev: tomorrow,
        algusaeg: '10:00',
        lõppaeg: '11:00',
        staatus: 'kinnitatud',
        märkused: 'Palun lõigake mitte liiga lühikeseks'
      },
      {
        kasutaja: klient1._id,
        teenus: teenused[4]._id, // Maniküür
        kuupäev: nextWeek,
        algusaeg: '14:00',
        lõppaeg: '15:00',
        staatus: 'ootel'
      },
      {
        kasutaja: klient2._id,
        teenus: teenused[3]._id, // Näohooldus
        kuupäev: tomorrow,
        algusaeg: '13:00',
        lõppaeg: '14:30',
        staatus: 'kinnitatud'
      }
    ]);

    console.log('Test bookings created');
    console.log('\n✅ Database seeded successfully!\n');
    console.log('Test accounts:');
    console.log('Admin: admin@salon.ee / admin123');
    console.log('Client 1: maria@test.ee / test123');
    console.log('Client 2: kati@test.ee / test123');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

connectDB().then(() => seedData());
