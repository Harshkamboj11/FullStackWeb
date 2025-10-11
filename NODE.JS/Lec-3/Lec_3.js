//creating my first node js server

const http = require('http');

const server = http.createServer((req,res) => {
    console.log(req);
    console.log(res)
})

const port = 5000;
server.listen(port, () => {
    console.log(`Server listening at http://localhost:${port}`);
})

// to see the constant listening of the server go to the localhost:3000 on your browser to see the constant listening in the browser