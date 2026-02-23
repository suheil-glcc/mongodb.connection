const mongoose = require('mongoose');
 
const url = 'mongodb://localhost:27017/testdb';

 mongoose.connect(url)
  .then(() => {
    console.log('connected to the database');
  })
   .catch(err => {
     console.log('error connecting to the database', err);
   })