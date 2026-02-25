// arguments ka use krke string ko format krta h...

var util = require('util');
var txt = 'Congratulate %s on his %dth birthday!';
var result = util.format(txt, 'ssss', 6);

console.log(result);
