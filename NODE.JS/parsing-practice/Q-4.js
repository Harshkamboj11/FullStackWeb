const http = require('http');
const url = require('url');

const server = http.createServer((req, res) => {
    if(req.url.startsWith('/greet')){
        let parseURL = url.parse(req.url, true).query;
        let name = parseURL.name;
        let age = parseURL.age;

        res.writeHead(200, {'Content-Type' : 'text/plain'})
        res.write(`Your Name is ${name} and age is ${age}`);
        res.end()
    }else {
        res.writeHead(200, { "Content-Type": "text/plain" });
        res.end("Go to /greet?name=YourName&age=YourAge");
    }
})

server.listen(5000, () => {
    console.log('Server is running')
})