const express = require('express');
const router = express.Router();
const { getBoards, getBoard, createBoard, updateBoard, deleteBoard } = require('../controllers/boardController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', protect, getBoards);
router.post('/', protect, createBoard);
router.get('/:id', protect, getBoard);
router.put('/:id', protect, updateBoard);
router.delete('/:id', protect, deleteBoard);

module.exports = router;
