const dotenv = require('dotenv');
const axios = require('axios');
const myconstant = require('../config/constant');
const Article = require('../models/article');
const { addArticles, getAllArticles } = require('../dao/articleDao')

dotenv.config();

async function addArticle(req, res) {
    try {
        const keyword = req.query.keyword;

        if (!keyword || keyword.trim() === '') {
            return res.status(myconstant.BAD_REQUEST).send({
                success: false,
                message: myconstant.INPUTMISSING,
            });
        }

        const apiKey = process.env.NEWSAPI_API_KEY;
        if (!apiKey) {
            return res.status(500).json({
                success: false,
                message: "Server misconfiguration",
            });
        }

        const url = `https://newsapi.org/v2/everything?q=${keyword}&pageSize=${myconstant.PAGELIMIT}&apiKey=${apiKey}`;
        const response = await axios.get(url);

        const articles = response.data.articles;

        const savedArticles = await addArticles(articles)

        return res.status(myconstant.DATA_CREATE_CODE).json({
            success: true,
            message: myconstant.SUCCESSCREATE,
            data: savedArticles ? savedArticles : [],
        });

    } catch (error) {
        return res.status(myconstant.ERR_CODE).json({
            success: false,
            message: myconstant.INTERNAL_SERVER_ERROR,
        });
    }
}

async function getArticle(req, res) {
    try {

        const articles = await getAllArticles();;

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
