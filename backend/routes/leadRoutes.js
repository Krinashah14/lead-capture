const express = require('express');
const { addLead, getLeads, deleteLead } = require('../controllers/leadController');
const basicAuth = require('../middleware/authMiddleware');

const router = express.Router();

// Public route (Contact form submission)
router.post('/', addLead);

// Admin routes (Protected with Basic Auth)
router.get('/', basicAuth, getLeads);
router.delete('/:id', basicAuth, deleteLead);

module.exports = router;
