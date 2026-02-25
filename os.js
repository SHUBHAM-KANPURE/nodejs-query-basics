const os = require('os');

// os ka internal storage batata h...
console.log("Platform: " + os.platform());

// os ka external storage batata h...
console.log("Architecture: " + os.arch());

// return an array containing information about the computer's CPU...
console.log("constants: " + os.cpus());
console.log("endianness: " + os.endianness());