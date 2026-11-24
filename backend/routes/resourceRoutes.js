const express = require('express');
const router = express.Router();
const {
  getResources,
  getResourceById,
  createResource,
  updateResource,
  deleteResource
} = require('../controllers/resourceController');
const { protectAdmin } = require('../middleware/auth');

router.route('/')
  .get(getResources)
  .post(protectAdmin, createResource);

router.route('/:id')
  .get(getResourceById)
  .put(protectAdmin, updateResource)
  .delete(protectAdmin, deleteResource);

module.exports = router;
