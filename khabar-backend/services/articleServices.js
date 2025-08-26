const dotenv = require('dotenv');
const axios = require('axios');
const myconstant = require('../config/constant');
const Article = require('../models/article');
const { addArticles, getAllArticles, getPaginatedArticles } = require('../dao/articleDao')

dotenv.config();

async function addArticle(req, res) {
    try {
        const keyword = req.query.keyword;

        if (!keyword || keyword.trim() === "") {
            return res.status(myconstant.BAD_REQUEST).json({
                success: false,
                message: myconstant.INPUTMISSING,
            });
        }

        const apiKey = process.env.NEWSAPI_API_KEY;
        if (!apiKey) {
            return res.status(500).json({
                success: false,
                message: myconstant.APIKEYNOTFOUND,
            });
        }

        const url = `https://newsapi.org/v2/everything?q=${keyword}&pageSize=${myconstant.DATALIMIT}&apiKey=${apiKey}`;
        const response = await axios.get(url);

        const articles = response.data.articles || [];

        if (articles.length === 0) {
            return res.status(200).json({
                success: true,
                message: "No articles found.",
                data: [],
            });
        }

        await Article.deleteMany({});
        const savedArticles = await Article.insertMany(articles);

        return res.status(myconstant.DATA_CREATE_CODE).json({
            success: true,
            message: myconstant.SUCCESSCREATE,
            data: savedArticles,
        });

    } catch (error) {
        console.error("❌ Backend error:", error.message);
        return res.status(myconstant.ERR_CODE).json({
            success: false,
            message: myconstant.INTERNAL_SERVER_ERROR,
        });
    }
}


async function getArticle(req, res) {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 6;
        const skip = (page - 1) * limit;

        const [articles, total] = await Promise.all([
            getPaginatedArticles(skip, limit),
            getAllArticles(true)
        ]);

        return res.status(myconstant.SUCCESS_CODE).json({
            success: true,
            message: myconstant.FOUND,
            data: articles,
            total: total.length,
            page,
            totalPages: Math.ceil(total.length / limit)
        });
    } catch (error) {
        console.error("Error while getting articles:", error);
        return res.status(myconstant.ERR_CODE).json({
            success: false,
            message: myconstant.INTERNAL_SERVER_ERROR
        });
    }
}




module.exports = { addArticle, getArticle };
