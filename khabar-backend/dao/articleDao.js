const Article = require('../models/article');

async function addArticles(articleData) {
   try {
      let savedArticles;
      await Article.deleteMany({});
      if (articleData.length > 0) {
         savedArticles = await Article.insertMany(articleData);
      }
      return savedArticles;
   }
   catch (error) {
      throw error;
   }
}

async function getAllArticles() {
   try {
      return Article.find().sort({ created_at: -1 });
   }
   catch (error) {
      throw error;
   }
}

module.exports = { addArticles, getAllArticles };