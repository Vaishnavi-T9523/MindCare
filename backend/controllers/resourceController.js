const Resource = require('../models/Resource');

// @desc    Get all self-help resources
// @route   GET /api/resources
// @access  Public
const getResources = async (req, res) => {
  try {
    const { category, search } = req.query;
    let query = {};

    if (category && category !== 'All') {
      query.category = category;
    }

    if (search && search.trim() !== '') {
      const regex = new RegExp(search.trim(), 'i');
      query.$or = [
        { title: regex },
        { description: regex },
        { category: regex }
      ];
    }

    const resources = await Resource.find(query).sort({ createdAt: 1 });

    res.status(200).json({
      success: true,
      count: resources.length,
      data: resources
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve self-help resources',
      error: err.message
    });
  }
};

// @desc    Get resource by ID
// @route   GET /api/resources/:id
// @access  Public
const getResourceById = async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id);
    if (!resource) {
      return res.status(404).json({
        success: false,
        message: 'Resource not found'
      });
    }
    res.status(200).json({
      success: true,
      data: resource
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Error fetching resource',
      error: err.message
    });
  }
};

// @desc    Create self-help resource
// @route   POST /api/resources
// @access  Private (Admin)
const createResource = async (req, res) => {
  try {
    const { title, category, description, steps, keyBenefits, interactiveType, readTime, icon } = req.body;

    const resource = await Resource.create({
      title,
      category,
      description,
      steps: Array.isArray(steps) ? steps : steps.split('\n').filter(s => s.trim().length > 0),
      keyBenefits: Array.isArray(keyBenefits) ? keyBenefits : (keyBenefits ? keyBenefits.split('\n').filter(b => b.trim().length > 0) : []),
      interactiveType: interactiveType || 'none',
      readTime: readTime || '3 min read',
      icon: icon || 'Shield'
    });

    res.status(201).json({
      success: true,
      message: 'Self-help resource created successfully',
      data: resource
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: 'Failed to create resource',
      error: err.message
    });
  }
};

// @desc    Update self-help resource
// @route   PUT /api/resources/:id
// @access  Private (Admin)
const updateResource = async (req, res) => {
  try {
    let resource = await Resource.findById(req.params.id);
    if (!resource) {
      return res.status(404).json({
        success: false,
        message: 'Resource not found'
      });
    }

    const updated = await Resource.findByIdAndUpdate(
      req.params.id,
      { ...req.body },
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      message: 'Resource updated successfully',
      data: updated
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: 'Failed to update resource',
      error: err.message
    });
  }
};

// @desc    Delete self-help resource
// @route   DELETE /api/resources/:id
// @access  Private (Admin)
const deleteResource = async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id);
    if (!resource) {
      return res.status(404).json({
        success: false,
        message: 'Resource not found'
      });
    }

    await Resource.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: `Resource '${resource.title}' deleted successfully.`
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Error deleting resource',
      error: err.message
    });
  }
};

module.exports = {
  getResources,
  getResourceById,
  createResource,
  updateResource,
  deleteResource
};
