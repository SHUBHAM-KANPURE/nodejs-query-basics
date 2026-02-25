// other files ka data read krne k liye...

var readline = require('readline');
var fs = require('fs');

var myInterface = readline.createInterface({
  input: fs.createReadStream('demofile1.html')
});

var lineno = 2;
myInterface.on('line', function (line) {
  lineno++;
  console.log('Line number ' + lineno + ': ' + line);
});



const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });
  
  readline.moveCursor(process.stdout, 5, 5);
  console.log("dx = 5, dy = 5");
  rl.close();