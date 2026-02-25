const  buf = Buffer.from('abc');
console.log(buf);

const buf1 = Buffer.from('a');
const buf2 = Buffer.from('b');
const x = Buffer.compare(buf1, buf2);
console.log(x);

var buf3 = Buffer.from('abcdefghijkl');
var buf4 = Buffer.from('Hello');
buf4.copy(buf3, 2);
console.log(buf3.toString());

const buf10 = Buffer.from('a');
const buf11 = Buffer.from('b');
const buf12 = Buffer.from('c');
const arr = [buf10, buf11, buf12];
const addbuf = Buffer.concat(arr);
console.log(addbuf.toString());