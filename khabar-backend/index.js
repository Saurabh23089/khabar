const express = require('express');
const app = express();
const config = require('./paraenv');
const bodyParser = require('body-parser');
const multer = require('multer');
const cors = require('cors');
const { configureCORS } = require('./config/configureCORS');
const {connectDB} = require('./config/dbConfig');
const {configureRoutes} = require('./routes/configureRoute')


// middlewares
app.use(bodyParser.json({ limit: '50mb' }));
app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }))
app.use(multer().any())
app.use(cors(configureCORS()))

configureRoutes(app);


app.get('/', (req, res) => {
    res.send('Khabar  Backend is up and running')
})

app.listen(config.PORT, () => {
    console.log("Server is running on port " + config.PORT);
})

connectDB();