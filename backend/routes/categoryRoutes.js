const express = require('express');
const router = express.Router();
const Category = require('../models/Category');
const Helpline = require('../models/Helpline');

// @desc    Get all categories with helpline counts
// @route   GET /api/categories
// @access  Public
router.get('/', async (req, res) => {
  try {
    const categories = await Category.find().sort({ order: 1, name: 1 });
    
    // Compute helpline counts per category
    const helplines = await Helpline.find();
    const countMap = {};
    helplines.forEach(h => {
      countMap[h.category] = (countMap[h.category] || 0) + 1;
    });

    const categoriesWithCount = categories.map(cat => ({
      _id: cat._id,
      name: cat.name,
      slug: cat.slug,
      description: cat.description,
      icon: cat.icon,
      count: countMap[cat.name] || 0
    }));

    res.status(200).json({
      success: true,
      data: categoriesWithCount
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Error fetching categories',
      error: err.message
    });
  }
});

module.exports = router;
