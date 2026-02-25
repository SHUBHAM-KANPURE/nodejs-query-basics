const mongoose = require('mongoose');

mongoose.set("strictQuery", false);
  
const connectDB = (url) => {
 mongoose.connect(url);
  
  console.log(mongoose.connection.readyState);
  return {
    state: 'up', 
    dbState: mongoose.STATES[mongoose.connection.readyState] 
 }
};

module.exports = connectDB;