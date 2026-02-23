const mongodb = require('mongoose');
const dotenv = require('dotenv');

async function connectdb() {
    try {
        await  mongodb.connect(process.env.MONGODB_COMPASS)  // allows u to  connect to the mongodb database
        console.log('database connected successfully');
    } catch(err) {       // error handling 
        console.log('database connection failed');
    }
}
module.exports = connectdb;
