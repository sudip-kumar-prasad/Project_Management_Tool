const Card = require('../models/Card');
const List = require('../models/List');

exports.createCard = async (req, res) => {
    const { title, description } = req.body;
    const { listId } = req.params;

    try {
        const list = await List.findById(listId).populate('board');
        if (!list) {
            return res.status(404).json({ message: 'List not found' });
        }

        // Check access
        const hasAccess = list.board.owner.toString() === req.user.id ||
            list.board.members.some(member => member.toString() === req.user.id);
        if (!hasAccess) {
            return res.status(403).json({ message: 'Access denied' });
        }

        const position = list.cards.length;
        const card = await Card.create({
            title,
            description,
            list: listId,
            position,
        });

        list.cards.push(card._id);
        await list.save();

        res.status(201).json(card);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

exports.updateCard = async (req, res) => {
    try {
        const card = await Card.findById(req.params.id).populate({
            path: 'list',
            populate: { path: 'board' }
        });

        if (!card) {
            return res.status(404).json({ message: 'Card not found' });
        }

        // Check access
        const hasAccess = card.list.board.owner.toString() === req.user.id ||
            card.list.board.members.some(member => member.toString() === req.user.id);
        if (!hasAccess) {
            return res.status(403).json({ message: 'Access denied' });
        }

        const { title, description, position, list } = req.body;
        if (title) card.title = title;
        if (description !== undefined) card.description = description;
        if (position !== undefined) card.position = position;

        // Move card to different list
        if (list && list !== card.list._id.toString()) {
            await List.findByIdAndUpdate(card.list._id, {
                $pull: { cards: card._id }
            });
            await List.findByIdAndUpdate(list, {
                $push: { cards: card._id }
            });
            card.list = list;
        }

        await card.save();
        res.json(card);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

exports.deleteCard = async (req, res) => {
    try {
        const card = await Card.findById(req.params.id).populate({
            path: 'list',
            populate: { path: 'board' }
        });

        if (!card) {
            return res.status(404).json({ message: 'Card not found' });
        }

        // Check access
        const hasAccess = card.list.board.owner.toString() === req.user.id ||
            card.list.board.members.some(member => member.toString() === req.user.id);
        if (!hasAccess) {
            return res.status(403).json({ message: 'Access denied' });
        }

        await List.findByIdAndUpdate(card.list._id, {
            $pull: { cards: card._id }
        });

        await Card.findByIdAndDelete(req.params.id);
        res.json({ message: 'Card deleted' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};
