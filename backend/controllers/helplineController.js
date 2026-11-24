const Helpline = require('../models/Helpline');

// @desc    Get all helplines with search, filtering, and pagination
// @route   GET /api/helplines
// @access  Public
const getHelplines = async (req, res) => {
  try {
    const { search, category, status, isEmergency, is24x7 } = req.query;
    let query = {};

    // Category filter
    if (category && category !== 'All') {
      query.category = category;
    }

    // Verification status filter
    if (status && status !== 'All') {
      query.verificationStatus = status;
    }

    // Emergency filter
    if (isEmergency !== undefined) {
      query.isEmergencyCrisis = isEmergency === 'true';
    }

    // 24x7 filter
    if (is24x7 === 'true') {
      query.is24x7 = true;
    }

    // Keyword search (across name, description, services, category, languages)
    if (search && search.trim() !== '') {
      const searchRegex = new RegExp(search.trim(), 'i');
      query.$or = [
        { name: searchRegex },
        { description: searchRegex },
        { category: searchRegex },
        { coverageArea: searchRegex },
        { languages: searchRegex },
        { servicesAvailable: searchRegex }
      ];
    }

    const helplines = await Helpline.find(query).sort({
      isEmergencyCrisis: -1,
      verificationStatus: 1,
      name: 1
    });

    res.status(200).json({
      success: true,
      count: helplines.length,
      data: helplines
    });
  } catch (err) {
    console.error('Error fetching helplines:', err);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching helplines',
      error: err.message
    });
  }
};

// @desc    Get single helpline by ID
// @route   GET /api/helplines/:id
// @access  Public
const getHelplineById = async (req, res) => {
  try {
    const helpline = await Helpline.findById(req.params.id);
    if (!helpline) {
      return res.status(404).json({
        success: false,
        message: 'Helpline contact not found'
      });
    }
    res.status(200).json({
      success: true,
      data: helpline
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Error fetching helpline details',
      error: err.message
    });
  }
};

// @desc    Create new helpline
// @route   POST /api/helplines
// @access  Private (Admin)
const createHelpline = async (req, res) => {
  try {
    const {
      name,
      category,
      phone,
      alternatePhone,
      tollFree,
      email,
      website,
      description,
      operatingHours,
      is24x7,
      languages,
      coverageArea,
      servicesAvailable,
      officialSourceUrl,
      verificationStatus,
      lastVerifiedDate,
      isEmergencyCrisis,
      verificationNotes
    } = req.body;

    // Build initial verification history record
    const historyEntry = {
      verifiedAt: lastVerifiedDate || new Date(),
      verifiedBy: req.admin?.name || 'Administrator',
      notes: verificationNotes || 'Initial creation and source verification',
      sourceUrl: officialSourceUrl,
      statusRecorded: verificationStatus || 'Verified'
    };

    const helpline = await Helpline.create({
      name,
      category,
      phone,
      alternatePhone,
      tollFree: Boolean(tollFree),
      email,
      website,
      description,
      operatingHours: operatingHours || '24/7',
      is24x7: is24x7 !== undefined ? Boolean(is24x7) : (operatingHours && operatingHours.includes('24/7')),
      languages: Array.isArray(languages) ? languages : (languages ? languages.split(',').map(l => l.trim()) : ['English', 'Hindi']),
      coverageArea: coverageArea || 'Pan-India',
      servicesAvailable: Array.isArray(servicesAvailable) ? servicesAvailable : (servicesAvailable ? servicesAvailable.split(',').map(s => s.trim()) : []),
      officialSourceUrl,
      verificationStatus: verificationStatus || 'Verified',
      lastVerifiedDate: lastVerifiedDate || new Date(),
      isEmergencyCrisis: Boolean(isEmergencyCrisis),
      verificationNotes,
      verificationHistory: [historyEntry]
    });

    res.status(201).json({
      success: true,
      message: 'Helpline successfully registered with verified credentials',
      data: helpline
    });
  } catch (err) {
    console.error('Error creating helpline:', err);
    res.status(400).json({
      success: false,
      message: 'Failed to create helpline. Please check required fields.',
      error: err.message
    });
  }
};

// @desc    Update helpline & log verification history
// @route   PUT /api/helplines/:id
// @access  Private (Admin)
const updateHelpline = async (req, res) => {
  try {
    let helpline = await Helpline.findById(req.params.id);
    if (!helpline) {
      return res.status(404).json({
        success: false,
        message: 'Helpline contact not found'
      });
    }

    const {
      name,
      category,
      phone,
      alternatePhone,
      tollFree,
      email,
      website,
      description,
      operatingHours,
      is24x7,
      languages,
      coverageArea,
      servicesAvailable,
      officialSourceUrl,
      verificationStatus,
      lastVerifiedDate,
      isEmergencyCrisis,
      verificationNotes
    } = req.body;

    // Check if verification details changed to append to history
    const isStatusChanged = verificationStatus && verificationStatus !== helpline.verificationStatus;
    const isDateUpdated = lastVerifiedDate && new Date(lastVerifiedDate).getTime() !== new Date(helpline.lastVerifiedDate).getTime();
    
    if (isStatusChanged || isDateUpdated || verificationNotes) {
      helpline.verificationHistory.push({
        verifiedAt: lastVerifiedDate || new Date(),
        verifiedBy: req.admin?.name || 'Administrator',
        notes: verificationNotes || `Status updated to ${verificationStatus || helpline.verificationStatus}`,
        sourceUrl: officialSourceUrl || helpline.officialSourceUrl,
        statusRecorded: verificationStatus || helpline.verificationStatus
      });
    }

    helpline.name = name !== undefined ? name : helpline.name;
    helpline.category = category !== undefined ? category : helpline.category;
    helpline.phone = phone !== undefined ? phone : helpline.phone;
    helpline.alternatePhone = alternatePhone !== undefined ? alternatePhone : helpline.alternatePhone;
    helpline.tollFree = tollFree !== undefined ? Boolean(tollFree) : helpline.tollFree;
    helpline.email = email !== undefined ? email : helpline.email;
    helpline.website = website !== undefined ? website : helpline.website;
    helpline.description = description !== undefined ? description : helpline.description;
    helpline.operatingHours = operatingHours !== undefined ? operatingHours : helpline.operatingHours;
    helpline.is24x7 = is24x7 !== undefined ? Boolean(is24x7) : helpline.is24x7;
    if (languages) {
      helpline.languages = Array.isArray(languages) ? languages : languages.split(',').map(l => l.trim());
    }
    helpline.coverageArea = coverageArea !== undefined ? coverageArea : helpline.coverageArea;
    if (servicesAvailable) {
      helpline.servicesAvailable = Array.isArray(servicesAvailable) ? servicesAvailable : servicesAvailable.split(',').map(s => s.trim());
    }
    helpline.officialSourceUrl = officialSourceUrl !== undefined ? officialSourceUrl : helpline.officialSourceUrl;
    helpline.verificationStatus = verificationStatus !== undefined ? verificationStatus : helpline.verificationStatus;
    helpline.lastVerifiedDate = lastVerifiedDate !== undefined ? lastVerifiedDate : helpline.lastVerifiedDate;
    helpline.isEmergencyCrisis = isEmergencyCrisis !== undefined ? Boolean(isEmergencyCrisis) : helpline.isEmergencyCrisis;
    helpline.verificationNotes = verificationNotes !== undefined ? verificationNotes : helpline.verificationNotes;

    const updatedHelpline = await helpline.save();

    res.status(200).json({
      success: true,
      message: 'Helpline updated successfully',
      data: updatedHelpline
    });
  } catch (err) {
    console.error('Error updating helpline:', err);
    res.status(400).json({
      success: false,
      message: 'Failed to update helpline',
      error: err.message
    });
  }
};

// @desc    Delete helpline
// @route   DELETE /api/helplines/:id
// @access  Private (Admin)
const deleteHelpline = async (req, res) => {
  try {
    const helpline = await Helpline.findById(req.params.id);
    if (!helpline) {
      return res.status(404).json({
        success: false,
        message: 'Helpline contact not found'
      });
    }

    await Helpline.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: `Helpline '${helpline.name}' has been successfully deleted.`
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Error deleting helpline',
      error: err.message
    });
  }
};

module.exports = {
  getHelplines,
  getHelplineById,
  createHelpline,
  updateHelpline,
  deleteHelpline
};
