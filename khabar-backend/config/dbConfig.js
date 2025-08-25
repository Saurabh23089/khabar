const dotenv = require('dotenv');
const process = require('process');
const mongoose = require('mongoose');
dotenv.config();

async function connectDB() {
   try {
      const conn = await mongoose.connect(process.env.MONGODB_URL);
      console.log("MonogoDB Connected successfully",conn.connection.host);
   }
   catch(error) {
     console.log('Error while connectiong to the MongoDB database',error);
     process.exit(1);
   }
}

module.exports = {connectDB}