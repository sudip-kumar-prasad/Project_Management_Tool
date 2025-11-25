const Board = require('../models/Board');

exports.getBoards = async (req, res) => {
    try {
        const boards = await Board.find({
            $or: [
                { owner: req.user.id },
                { members: req.user.id }
            ]
        }).populate('owner', 'username email');

        res.json(boards);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

exports.getBoard = async (req, res) => {
    try {
        const board = await Board.findById(req.params.id)
            .populate('owner', 'username email')
            .populate('members', 'username email')
            .populate({
                path: 'lists',
                populate: {
                    path: 'cards'
                }
            });

        if (!board) {
            return res.status(404).json({ message: 'Board not found' });
        }

        // Check if user has access
        const hasAccess = board.owner._id.toString() === req.user.id ||
            board.members.some(member => member._id.toString() === req.user.id);

        if (!hasAccess) {
            return res.status(403).json({ message: 'Access denied' });
        }

        res.json(board);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

exports.createBoard = async (req, res) => {
    const { title, background } = req.body;

    try {
        const board = await Board.create({
            title,
            background: background || '#0079bf',
            owner: req.user.id,
            members: [req.user.id],
        });

        const populatedBoard = await Board.findById(board._id)
            .populate('owner', 'username email');

        res.status(201).json(populatedBoard);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

exports.updateBoard = async (req, res) => {
    try {
        const board = await Board.findById(req.params.id);

        if (!board) {
            return res.status(404).json({ message: 'Board not found' });
        }

        if (board.owner.toString() !== req.user.id) {
            return res.status(403).json({ message: 'Not authorized' });
        }

        const { title, background } = req.body;
        if (title) board.title = title;
        if (background) board.background = background;

        await board.save();

        const updatedBoard = await Board.findById(board._id)
            .populate('owner', 'username email');

        res.json(updatedBoard);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

exports.deleteBoard = async (req, res) => {
    try {
        const board = await Board.findById(req.params.id);

        if (!board) {
            return res.status(404).json({ message: 'Board not found' });
        }

        if (board.owner.toString() !== req.user.id) {
            return res.status(403).json({ message: 'Not authorized' });
        }

        await Board.findByIdAndDelete(req.params.id);

        res.json({ message: 'Board deleted' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};
