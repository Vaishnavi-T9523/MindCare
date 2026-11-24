const Article = require('../models/Article');

// @desc    Get all articles with category and search filter
// @route   GET /api/articles
// @access  Public
const getArticles = async (req, res) => {
  try {
    const { category, search } = req.query;
    let query = {};

    if (category && category !== 'All') {
      query.category = category;
    }

    if (search && search.trim() !== '') {
      const searchRegex = new RegExp(search.trim(), 'i');
      query.$or = [
        { title: searchRegex },
        { summary: searchRegex },
        { category: searchRegex },
        { tags: searchRegex }
      ];
    }

    const articles = await Article.find(query).sort({ isFeatured: -1, createdAt: -1 });

    res.status(200).json({
      success: true,
      count: articles.length,
      data: articles
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch awareness articles',
      error: err.message
    });
  }
};

// @desc    Get article by slug or ID
// @route   GET /api/articles/:identifier
// @access  Public
const getArticleByIdentifier = async (req, res) => {
  try {
    const { identifier } = req.params;
    let article = await Article.findOne({ slug: identifier });
    
    if (!article && identifier.match(/^[0-9a-fA-F]{24}$/)) {
      article = await Article.findById(identifier);
    }

    if (!article) {
      return res.status(404).json({
        success: false,
        message: 'Article not found'
      });
    }

    res.status(200).json({
      success: true,
      data: article
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Error fetching article details',
      error: err.message
    });
  }
};

// @desc    Create article
// @route   POST /api/articles
// @access  Private (Admin)
const createArticle = async (req, res) => {
  try {
    const { title, slug, category, summary, content, readingTime, mythsAndFacts, author, isFeatured, tags } = req.body;

    const generatedSlug = slug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

    const existing = await Article.findOne({ slug: generatedSlug });
    if (existing) {
      return res.status(400).json({
        success: false,
        message: 'An article with this title/slug already exists'
      });
    }

    const article = await Article.create({
      title,
      slug: generatedSlug,
      category,
      summary,
      content,
      readingTime: readingTime || '4 min read',
      mythsAndFacts: mythsAndFacts || [],
      author: author || 'MindCare Editorial & Clinical Review Team',
      isFeatured: Boolean(isFeatured),
      tags: Array.isArray(tags) ? tags : (tags ? tags.split(',').map(t => t.trim()) : [])
    });

    res.status(201).json({
      success: true,
      message: 'Article successfully published',
      data: article
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: 'Error creating article',
      error: err.message
    });
  }
};

// @desc    Update article
// @route   PUT /api/articles/:id
// @access  Private (Admin)
const updateArticle = async (req, res) => {
  try {
    let article = await Article.findById(req.params.id);
    if (!article) {
      return res.status(404).json({
        success: false,
        message: 'Article not found'
      });
    }

    const updatedArticle = await Article.findByIdAndUpdate(
      req.params.id,
      { ...req.body },
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      message: 'Article updated successfully',
      data: updatedArticle
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: 'Error updating article',
      error: err.message
    });
  }
};

// @desc    Delete article
// @route   DELETE /api/articles/:id
// @access  Private (Admin)
const deleteArticle = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);
    if (!article) {
      return res.status(404).json({
        success: false,
        message: 'Article not found'
      });
    }

    await Article.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: `Article '${article.title}' deleted successfully.`
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Error deleting article',
      error: err.message
    });
  }
};

module.exports = {
  getArticles,
  getArticleByIdentifier,
  createArticle,
  updateArticle,
  deleteArticle
};
