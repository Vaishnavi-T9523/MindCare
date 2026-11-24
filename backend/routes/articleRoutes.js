const express = require('express');
const router = express.Router();
const {
  getArticles,
  getArticleByIdentifier,
  createArticle,
  updateArticle,
  deleteArticle
} = require('../controllers/articleController');
const { protectAdmin } = require('../middleware/auth');

router.route('/')
  .get(getArticles)
  .post(protectAdmin, createArticle);

router.route('/:identifier')
  .get(getArticleByIdentifier)
  .put(protectAdmin, updateArticle)
  .delete(protectAdmin, deleteArticle);

module.exports = router;
