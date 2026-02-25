// Look up a web address, and write it's IP address....

const dns = require('dns');
const w3 =  dns.lookup('www.w3schools.com', function(err, addresses, family) {
    console.log(addresses);
});

// all IP addresses ka array counting return krta h, jo current server se belong krte h..
console.log(dns.getServers());

