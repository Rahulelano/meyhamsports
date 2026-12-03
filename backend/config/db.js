const mongoose = require('mongoose');
const GalleryItem = require('../models/GalleryItem');
const SeedState = require('../models/SeedState');

const INITIAL_GALLERY_ITEMS = [
  {
    mediaUrl: '/images/gallery/silambam-world-record.jpg',
    mediaType: 'image',
    heading: 'Silambam 4hours non stop World record',
    alt: 'Silambam 4hours non stop World record - Meyham Sports Academy',
  },
  {
    mediaUrl: '/images/gallery/coimbatore-district-silambam-championship.jpg',
    mediaType: 'image',
    heading: 'Coimbatore district level Silambam championship',
    alt: 'Coimbatore district level Silambam championship - Meyham Sports Academy',
  },
  {
    mediaUrl: '/images/gallery/silambam-4hours-magazine.jpg',
    mediaType: 'image',
    heading: '4hours non stop Silambam magazine Pic',
    alt: '4hours non stop Silambam magazine Pic - Meyham Sports Academy',
  },
  {
    mediaUrl: '/images/gallery/karate-silambam-district-meet-winners.jpg',
    mediaType: 'image',
    heading: 'KARATE and Silambam district meet winners',
    alt: 'KARATE and Silambam district meet winners - Meyham Sports Academy',
  },
  {
    mediaUrl: '/images/gallery/best-silambam-master-award-2023.jpg',
    mediaType: 'image',
    heading: 'Best Silambam master award 2023',
    alt: 'Best Silambam master award 2023 - Meyham Sports Academy',
  },
  {
    mediaUrl: '/images/gallery/team-participate-4hours-silambam-world-record.jpg',
    mediaType: 'image',
    heading: 'Our team participate in 4hours non stop Silambam World record event',
    alt: 'Our team participate in 4hours non stop Silambam World record event - Meyham Sports Academy',
  },
  {
    mediaUrl: '/images/gallery/coimbatore-international-silambam-championship-2024.jpg',
    mediaType: 'image',
    heading: 'Coimbatore international Silambam championship 2024',
    alt: 'Coimbatore international Silambam championship 2024 - Meyham Sports Academy',
  },
  {
    mediaUrl: '/images/gallery/newspaper-cutting.jpg',
    mediaType: 'image',
    heading: 'News Paper cutting',
    alt: 'News Paper cutting - Meyham Sports Academy',
  },
  {
    mediaUrl: '/images/gallery/special-meet-rs-1-ruppy-idli-patti.jpg',
    mediaType: 'image',
    heading: 'Special meet with rs 1 ruppy idli patti',
    alt: 'Special meet with rs 1 ruppy idli patti - Meyham Sports Academy',
  },
  {
    mediaUrl: '/images/gallery/best-silambam-master-award.jpg',
    mediaType: 'image',
    heading: 'Best Silambam master award',
    alt: 'Best Silambam master award - Meyham Sports Academy',
  },
  {
    mediaUrl: '/images/gallery/guinness-world-record-in-karate.jpg',
    mediaType: 'image',
    heading: 'Guinness World record in Karate',
    alt: 'Guinness World record in Karate - Meyham Sports Academy',
  },
  {
    mediaUrl: '/images/gallery/sgadf-state-championships.jpg',
    mediaType: 'image',
    heading: 'SGADF State championships',
    alt: 'SGADF State championships - Meyham Sports Academy',
  },
  {
    mediaUrl: '/images/gallery/3rd-national-silambam-championship-2025.jpg',
    mediaType: 'image',
    heading: '3rd National Silambam championship-2025',
    alt: '3rd National Silambam championship-2025 - Meyham Sports Academy',
  },
  {
    mediaUrl: '/images/gallery/guinness-world-record-silambam-1.jpg',
    mediaType: 'image',
    heading: 'Guinness World record Silambam',
    alt: 'Guinness World record Silambam - Meyham Sports Academy',
  },
  {
    mediaUrl: '/images/gallery/guinness-world-record-silambam-2.jpg',
    mediaType: 'image',
    heading: 'Guinness World record Silambam',
    alt: 'Guinness World record Silambam - Meyham Sports Academy',
  },
  {
    mediaUrl: '/images/gallery/guinness-world-record-silambam-3.jpg',
    mediaType: 'image',
    heading: 'Guinness World record Silambam',
    alt: 'Guinness World record Silambam - Meyham Sports Academy',
  },
  {
    mediaUrl: '/images/gallery/guinness-world-record-silambam-4.jpg',
    mediaType: 'image',
    heading: 'Guinness World record Silambam',
    alt: 'Guinness World record Silambam - Meyham Sports Academy',
  },
  {
    mediaUrl: '/images/gallery/silambam-open-national-championship.jpg',
    mediaType: 'image',
    heading: 'Silambam open National championship',
    alt: 'Silambam open National championship - Meyham Sports Academy',
  },
  {
    mediaUrl: '/images/gallery/2025-international-merit-championship-malaysia.jpg',
    mediaType: 'image',
    heading: '2025 international merit Championship Malaysia',
    alt: '2025 international merit Championship Malaysia - Meyham Sports Academy',
  },
  {
    mediaUrl: '/images/gallery/sgadf-welcoming-shivam-thakur.jpg',
    mediaType: 'image',
    heading: 'SGADF founder coimbatore welcoming Shivam Thakur country pistol shooter',
    alt: 'SGADF founder coimbatore welcoming Shivam Thakur country pistol shooter - Meyham Sports Academy',
  },
  {
    mediaUrl: '/images/gallery/sgadf-state-championships-2.jpg',
    mediaType: 'image',
    heading: 'SGADF State championships',
    alt: 'SGADF State championships - Meyham Sports Academy',
  },
  {
    mediaUrl: '/images/gallery/sgadf-state-championships-3.jpg',
    mediaType: 'image',
    heading: 'SGADF State championships',
    alt: 'SGADF State championships - Meyham Sports Academy',
  },
  {
    mediaUrl: '/images/gallery/sgadf-state-championships-4.jpg',
    mediaType: 'image',
    heading: 'SGADF State championships',
    alt: 'SGADF State championships - Meyham Sports Academy',
  },
  {
    mediaUrl: '/images/gallery/state-championships-karate.jpg',
    mediaType: 'image',
    heading: 'State championships karate',
    alt: 'State championships karate - Meyham Sports Academy',
  },
  {
    mediaUrl: '/images/gallery/payak-yuva-kendra-silambam-championship.jpg',
    mediaType: 'image',
    heading: 'Payak Yuva Kendra Silambam Championship',
    alt: 'Payak Yuva Kendra Silambam Championship - Meyham Sports Academy',
  },
  {
    mediaUrl: '/images/gallery/best-martial-arts-coach-2025-award.jpg',
    mediaType: 'image',
    heading: 'Best martial arts coach 2025 award',
    alt: 'Best martial arts coach 2025 award - Meyham Sports Academy',
  },
  {
    mediaUrl: '/images/gallery/sgadf-national-tournament-munnar-2026.jpg',
    mediaType: 'image',
    heading: 'SGADF national tournament in munnar 2026 - KARATE archery Silambam',
    alt: 'SGADF national tournament in munnar 2026 - KARATE archery Silambam - Meyham Sports Academy',
  },
];

async function seedInitialGalleryOnce() {
  const alreadySeeded = await SeedState.findOne({ key: 'initial_gallery_v1' });
  if (alreadySeeded) return;

  const existingCount = await GalleryItem.countDocuments();
  if (existingCount === 0) {
    // Insert with descending timestamps so original order is preserved when sorted newest-first
    const baseTime = Date.now();
    const docs = INITIAL_GALLERY_ITEMS.map((item, idx) => ({
      ...item,
      createdAt: new Date(baseTime - idx * 1000),
      updatedAt: new Date(baseTime - idx * 1000),
    }));
    await GalleryItem.insertMany(docs);
  }

  await SeedState.create({ key: 'initial_gallery_v1', completed: true });
}

async function connectDatabase() {
  const dbUrl = (process.env.DB_URL || '').trim();
  if (!dbUrl) {
    throw new Error('DB_URL is missing in .env');
  }

  await mongoose.connect(dbUrl, {
    serverSelectionTimeoutMS: 10000,
  });

  console.log('Connected to MongoDB successfully');
  await seedInitialGalleryOnce();
}

module.exports = { connectDatabase };
