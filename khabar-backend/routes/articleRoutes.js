const express = require('express');
const articleRouter = express.Router();
const {addArticle,getArticle} = require('../services/articleServices')

articleRouter.post('/',addArticle)
articleRouter.get('/',getArticle)

module.exports = articleRouter;

