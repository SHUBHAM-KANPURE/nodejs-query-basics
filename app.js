require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const app = express();

var bodyParser = require('body-parser')
// var urlencodedParser = bodyParser.urlencoded({ extended: false })
app.use(bodyParser.urlencoded({limit: "50mb", extended: true}))
const userRouter = require('./routes/userRoutes');
const authRouter = require('./routes/authRoutes');
app.use(express.json());
app.use('/api/v1/user', userRouter);
app.use('/api/v1/auth', authRouter);
const fs = require('fs');
const path = require('path')
const url = "mongodb+srv://ibrshubham:ibrshubham123@cluster0.cixlfxq.mongodb.net/shubh"
// mongoose.set("strictQuery", true);
const startt = async () => {
  // strictquery ko false krna pdta hh.....
  mongoose.set("strictQuery", false);
  mongoose.connect(url, () => {
    console.log("Connected to MongoDB");
  });
}
startt();

const connectDB = require('./db/connect');
const querystring = require("querystring");
const q = querystring.parse('year=2023&month=January');
console.log(q.month);

// const http = require('http');
console.log("shubham");

// const server = http.createServer(function (req, res) {
//     console.log("shubham")
//     res.writeHead(200, {'Content-Type': 'text/html'});
//     res.write('Hello World');
    
// }).listen(8080);


// this create for add data...
const user = {
  "user5" : {
    "name" : "sk",
    "password" : "password4",
    "profession" : "librarian",
    "id": 5
  }
}

app.get('/listUsers', function (req, res) {
  fs.readFile( __dirname + "/" + "customer.json", 'utf8', function (err, data) {
     console.log( data );
     res.send( data );
  });
})

app.post('/addstaticUser', function (req, res) {
  // First read existing users.
  fs.readFile( __dirname + "/" + "customer.json", user, function (err, data) {
     data = JSON.parse( data );
     data["user5"] = user["user5"];
     console.log( data );
     res.send( JSON.stringify(data));
  });
})



app.delete('/deleteUser', function (req, res) {
  const id = 2;
  fs.readFile( __dirname + "/" + "customer.json", "utf-8", function (err, data) {
    data = JSON.parse(data);
    
  
    //{"user1":{"name":"mahesh","password":"password1","profession":"teacher","id":1},"user2":{"name":"suresh","password":"password2","profession":"librarian","id":2},"user3":{"name":"ramesh","password":"password3","profession":"clerk","id":3}}
    //console.log(data["user" +id]);
    delete data["user"+id];
    const str =JSON.stringify(data);
    //console.log( data );
    fs.writeFile("customer.json", str, (err) => {
      if (err)
        console.log(err);
      else {
        console.log("File written successfully\n");
        // console.log("The written has the following contents:");
        console.log(fs.readFileSync("customer.json", "utf8"));
      }
    });
    res.send(data);
    
  })

  
})

const port = process.env.PORT || 4000;
// server.close();

// const start = async () => {
//   try {
//     const conn = await connectDB(process.env.MONGO_URL);
//     console.log(conn);
//     app.listen(port, () =>
//       console.log(`Server is listening on port ${port}...`)
//     );
  
//   } catch (error) {
//     console.log(error);
//   }
// };

// start();

