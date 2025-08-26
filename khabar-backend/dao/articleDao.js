const Article = require('../models/article');

const addArticles = async (articles) => {
    if (!articles || articles.length === 0) return [];
    await Article.deleteMany({});
    return await Article.insertMany(articles);
};

const getAllArticles = async (raw = false) => {
    if (raw) return await Article.find();
    return await Article.find().sort({ createdAt: -1 });
};

const getPaginatedArticles = async (skip, limit) => {
    return await Article.find().sort({ createdAt: -1 }).skip(skip).limit(limit);
};

module.exports = {
    addArticles,
    getAllArticles,
    getPaginatedArticles
};
