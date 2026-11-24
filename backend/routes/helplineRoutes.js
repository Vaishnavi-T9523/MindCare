const express = require('express');
const router = express.Router();
const {
  getHelplines,
  getHelplineById,
  createHelpline,
  updateHelpline,
  deleteHelpline
} = require('../controllers/helplineController');
const { protectAdmin } = require('../middleware/auth');

router.route('/')
  .get(getHelplines)
  .post(protectAdmin, createHelpline);

router.route('/:id')
  .get(getHelplineById)
  .put(protectAdmin, updateHelpline)
  .delete(protectAdmin, deleteHelpline);

module.exports = router;
