const mongoose = require('mongoose');

const articleSchema = new mongoose.Schema({
    source: {
        id: {
            type: String,
            default: null
        },
        name: {
            type: String,
            required: true
        }
    },
    author: {
        type: String
    },
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    url: {
        type: String,
        required: true
    },
    urlToImage: {
        type: String
    },
    publishedAt: {
        type: Date
    },
    content: {
        type: String
    },
}, {
    timestamps: {
        createdAt: 'created_at',
        updatedAt: 'modified_at'
    }
})

module.exports = new mongoose.model('Article', articleSchema);