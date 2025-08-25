const dotenv = require('dotenv');
const axios = require('axios');
const myconstant = require('../config/constant');
const Article = require('../models/article');

dotenv.config();

async function addArticle(req, res) {
    try {
        const keyword = req.query.keyword;

        console.log("keyword from query params", keyword);

        if (!keyword || keyword.trim() === '') {
            return res.status(myconstant.BAD_REQUEST).send({
                success: false,
                message: myconstant.INPUTMISSING,
            });
        }

        const apiKey = process.env.NEWSAPI_API_KEY;
        if (!apiKey) {
            console.error("❌ NEWSAPI_API_KEY not found in .env");
            return res.status(500).json({
                success: false,
                message: "Server misconfiguration",
            });
        }

        const url = `https://newsapi.org/v2/everything?q=${keyword}&pageSize=${myconstant.PAGELIMIT}&apiKey=${apiKey}`;
        const response = await axios.get(url);

        console.log("response from news api api", response);

        const articles = response.data.articles;

        if (!articles || articles.length === 0) {
            return res.status(404).json({
                success: false,
                message: myconstant.NOARTICLEFOUND,
            });
        }

        await Article.deleteMany({}); // Clear old articles
        const savedArticles = await Article.insertMany(articles);

        return res.status(myconstant.DATA_CREATE_CODE).json({
            success: true,
            message: myconstant.SUCCESSCREATE,
            data: savedArticles,
        });

    } catch (error) {
        console.error("❌ Error while adding articles:", error.message);
        return res.status(myconstant.ERR_CODE).json({
            success: false,
            message: myconstant.INTERNAL_SERVER_ERROR,
        });
    }
}

async function getArticle(req, res) {
    try {

        const articles = await Article.find().sort({ created_at: -1 });

        return res.status(myconstant.SUCCESS_CODE).json({
            success: true,
            message: myconstant.FOUND,
            data: articles,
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
