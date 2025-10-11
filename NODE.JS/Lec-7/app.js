const http = require('http');

const server = http.createServer((req,res) => {
    console.log(req);
})

const port = 5200;
server.listen(port, () => {
    console.log(`Server listening at http://localhost:${port}/`);
})