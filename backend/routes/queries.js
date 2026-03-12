import express from 'express';
import axios from 'axios';
import SavedQuery from '../models/SavedQuery.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();
const NEWS_API_BASE = 'https://newsapi.org/v2';

// Get all saved queries for a user
router.get('/', protect, async (req, res) => {
  try {
    const queries = await SavedQuery.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, queries });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Create a new saved query
router.post('/', protect, async (req, res) => {
  try {
    const { queryName, searchTerm, country, sortBy, pageSize } = req.body;

    if (!queryName) {
      return res.status(400).json({ success: false, message: 'Query name is required' });
    }

    const query = await SavedQuery.create({
      userId: req.user.id,
      queryName,
      searchTerm: searchTerm || '',
      country: country || 'us',
      sortBy: sortBy || 'publishedAt',
      pageSize: pageSize || 20
    });

    res.status(201).json({ success: true, query });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Execute a saved query (fetch fresh articles)
router.get('/:id/execute', protect, async (req, res) => {
  try {
    const query = await SavedQuery.findOne({ _id: req.params.id, userId: req.user.id });

    if (!query) {
      return res.status(404).json({ success: false, message: 'Saved query not found' });
    }

    const params = {
      apiKey: process.env.NEWS_API_KEY,
      pageSize: query.pageSize
    };

    let newsResponse;

    if (query.searchTerm) {
      // Use 'everything' endpoint for search queries
      params.q = query.searchTerm;
      params.sortBy = query.sortBy;
      newsResponse = await axios.get(`${NEWS_API_BASE}/everything`, { params });
    } else {
      // Use 'top-headlines' endpoint for country-based queries
      params.country = query.country;
      newsResponse = await axios.get(`${NEWS_API_BASE}/top-headlines`, { params });
    }

    // Update the last ran timestamp
    query.updatedAt = new Date();
    await query.save();

    res.status(200).json({
      success: true,
      query: {
        id: query._id,
        name: query.queryName,
        searchTerm: query.searchTerm,
        country: query.country
      },
      articles: newsResponse.data.articles
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Update a saved query
router.put('/:id', protect, async (req, res) => {
  try {
    let query = await SavedQuery.findOne({ _id: req.params.id, userId: req.user.id });

    if (!query) {
      return res.status(404).json({ success: false, message: 'Saved query not found' });
    }

    const { queryName, searchTerm, country, sortBy, pageSize } = req.body;

    if (queryName) query.queryName = queryName;
    if (searchTerm !== undefined) query.searchTerm = searchTerm;
    if (country) query.country = country;
    if (sortBy) query.sortBy = sortBy;
    if (pageSize) query.pageSize = pageSize;

    query = await query.save();

    res.status(200).json({ success: true, query });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Delete a saved query
router.delete('/:id', protect, async (req, res) => {
  try {
    const query = await SavedQuery.findOneAndDelete({ _id: req.params.id, userId: req.user.id });

    if (!query) {
      return res.status(404).json({ success: false, message: 'Saved query not found' });
    }

    res.status(200).json({ success: true, message: 'Query deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
