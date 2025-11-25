const List = require('../models/List');
const Board = require('../models/Board');

exports.createList = async (req, res) => {
    const { title } = req.body;
    const { boardId } = req.params;

    try {
        const board = await Board.findById(boardId);
        if (!board) {
            return res.status(404).json({ message: 'Board not found' });
        }

        // Check access
        const hasAccess = board.owner.toString() === req.user.id ||
            board.members.some(member => member.toString() === req.user.id);
        if (!hasAccess) {
            return res.status(403).json({ message: 'Access denied' });
        }

        const position = board.lists.length;
        const list = await List.create({
            title,
            board: boardId,
            position,
        });

        board.lists.push(list._id);
        await board.save();

        res.status(201).json(list);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

exports.updateList = async (req, res) => {
    try {
        const list = await List.findById(req.params.id).populate('board');
        if (!list) {
            return res.status(404).json({ message: 'List not found' });
        }

        // Check access
        const hasAccess = list.board.owner.toString() === req.user.id ||
            list.board.members.some(member => member.toString() === req.user.id);
        if (!hasAccess) {
            return res.status(403).json({ message: 'Access denied' });
        }

        const { title, position } = req.body;
        if (title) list.title = title;
        if (position !== undefined) list.position = position;

        await list.save();
        res.json(list);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

exports.deleteList = async (req, res) => {
    try {
        const list = await List.findById(req.params.id).populate('board');
        if (!list) {
            return res.status(404).json({ message: 'List not found' });
        }

        // Check access
        const hasAccess = list.board.owner.toString() === req.user.id ||
            list.board.members.some(member => member.toString() === req.user.id);
        if (!hasAccess) {
            return res.status(403).json({ message: 'Access denied' });
        }

        await Board.findByIdAndUpdate(list.board._id, {
            $pull: { lists: list._id }
        });

        await List.findByIdAndDelete(req.params.id);
        res.json({ message: 'List deleted' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};
