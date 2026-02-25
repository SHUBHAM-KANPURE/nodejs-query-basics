// buffer data ko string me decode krta h....

var sd = require('string_decoder').StringDecoder;
var d = new sd('utf8');
var b = Buffer('abc');

console.log(b); //write buffer
console.log(d.write(b)); // write decoded buffer
console.log(d.end(b));