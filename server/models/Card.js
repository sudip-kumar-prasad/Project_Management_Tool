const mongoose = require('mongoose');

const CardSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
    },
    list: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'List',
        required: true,
    },
    members: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    }],
    labels: [{
        color: String,
        name: String,
    }],
    dueDate: {
        type: Date,
    },
    position: {
        type: Number,
        required: true,
    },
}, { timestamps: true });

module.exports = mongoose.model('Card', CardSchema);
