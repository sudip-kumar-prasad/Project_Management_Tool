const express = require('express');
const router = express.Router();
const { createCard, updateCard, deleteCard } = require('../controllers/cardController');
const { protect } = require('../middleware/authMiddleware');

router.post('/lists/:listId/cards', protect, createCard);
router.put('/:id', protect, updateCard);
router.delete('/:id', protect, deleteCard);

module.exports = router;
