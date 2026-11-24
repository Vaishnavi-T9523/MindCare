const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Category = require('../models/Category');
const Helpline = require('../models/Helpline');
const Article = require('../models/Article');
const Resource = require('../models/Resource');
const Admin = require('../models/Admin');
const { categoriesData, helplinesData, articlesData, resourcesData } = require('./seedData');

dotenv.config();

const seedAll = async () => {
  try {
    console.log('[Seeder] Starting data population for MindCare platform...');

    // 1. Seed Categories
    await Category.deleteMany({});
    const createdCategories = await Category.insertMany(categoriesData);
    console.log(`[Seeder] Seeded ${createdCategories.length} categories.`);

    // 2. Seed Helplines
    await Helpline.deleteMany({});
    const helplinesWithHistory = helplinesData.map(h => ({
      ...h,
      verificationHistory: [{
        verifiedAt: h.lastVerifiedDate,
        verifiedBy: 'MindCare Editorial Verification Staff',
        notes: h.verificationNotes || 'Official source verified',
        sourceUrl: h.officialSourceUrl,
        statusRecorded: h.verificationStatus
      }]
    }));
    const createdHelplines = await Helpline.insertMany(helplinesWithHistory);
    console.log(`[Seeder] Seeded ${createdHelplines.length} verified official Indian helplines.`);

    // 3. Seed Articles
    await Article.deleteMany({});
    const createdArticles = await Article.insertMany(articlesData);
    console.log(`[Seeder] Seeded ${createdArticles.length} awareness articles.`);

    // 4. Seed Resources
    await Resource.deleteMany({});
    const createdResources = await Resource.insertMany(resourcesData);
    console.log(`[Seeder] Seeded ${createdResources.length} self-help resources.`);

    // 5. Seed Admin User
    const adminEmail = (process.env.ADMIN_DEFAULT_EMAIL || 'admin@mindcare.org').toLowerCase();
    const adminPassword = process.env.ADMIN_DEFAULT_PASSWORD || 'MindCare@Admin2026!';
    
    let admin = await Admin.findOne({ email: adminEmail });
    if (!admin) {
      admin = await Admin.create({
        name: 'MindCare Chief Administrator',
        email: adminEmail,
        password: adminPassword,
        role: 'SuperAdmin',
        lastLogin: new Date()
      });
      console.log(`[Seeder] Default administrator created: ${adminEmail}`);
    } else {
      console.log(`[Seeder] Administrator account already exists: ${adminEmail}`);
    }

    console.log('[Seeder] All database records successfully seeded!');
    return true;
  } catch (err) {
    console.error('[Seeder] Error seeding data:', err);
    throw err;
  }
};

// If run directly from CLI
if (require.main === module) {
  const { connectDB } = require('../config/db');
  connectDB()
    .then(async () => {
      await seedAll();
      process.exit(0);
    })
    .catch((err) => {
      console.error(err);
      process.exit(1);
    });
}

module.exports = { seedAll };
