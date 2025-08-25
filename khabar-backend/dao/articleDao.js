const Article = require('../models/article');

async function addArticles(articleData) {
   try {
     await Article.deleteMany({}); 
      const savedArticles = await Article.insertMany(articleData);
      return savedArticles;
   }
   catch(error) {
       throw error;
   }
}

module.exports = {addArticles};