console.log("shubham")

// other files ko read krne ke liye (fs.readfile)...
var fs = require('fs');
fs.readFile('fsdemofile.txt', 'utf8', function(err, data) {
  if (err) throw err;
  console.log(data);
});
