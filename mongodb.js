// const mongoose = require("mongoose");

// // var MongoClient = require('mongodb').MongoClient;

// // var url = "mongodb://localhost:27017/mydb";
// var url = "mongodb+srv://ibrshubham:<ibrshubham123>@cluster0.cixlfxq.mongodb.net/shubham";

// mongoose.connect(url, function (err, db) {
    
//     if (err) throw err;
//     console.log('Database created..');
//     db.close();
// });


// const mongoose = require('mongoose');

// const url = "mongodb+srv://ibrshubham:<ibrshubham123>@cluster0.cixlfxq.mongodb.net/shubham";



// module.exports = connectDB;

// await connectDB(url);


const mongoose = require('mongoose');
const url = "mongodb+srv://ibrshubham:<ibrshubham123>@cluster0.cixlfxq.mongodb.net/shubham";

const connectDB = (url) => {
    return mongoose.connect(url);    
};
const start = async () => {
    try {
      await connectDB(url);
      console.log('db created');
    } catch (error) {
      console.log(error);
    }
  };