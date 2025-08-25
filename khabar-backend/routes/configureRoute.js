const article = require('../models/article');
const articleRouter = require('./articleRoutes');

function configureRoutes(app) {
    app.use('/api/v1/articles',articleRouter)
}

module.exports = {configureRoutes}

