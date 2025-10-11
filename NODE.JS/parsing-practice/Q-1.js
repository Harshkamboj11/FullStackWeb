const http = require('http');

const server = http.createServer((req, res) => {
    let body = '';

    if(req.method === 'GET' && req.url === '/' ){
        res.setHeader('Content-Type', 'text/html')
        res.write('<html>')
        res.write('<head>')
        res.write('<form action="/user-details" method="POST">')
        res.write('<label for="username">Username:</label>')
        res.write('<input type="text" id="username" name="username" placeholder="Enter your username">')
        res.write('<label for="password">Password:</label>')
        res.write('<input type="password" id="password" name="password"> <br>')
        res.write('<button type="submit">Send Data</button>')
        res.write('</form>')
        res.write('</head>')
        res.write('</html>')
        return res.end();
    }

    if(req.method === 'POST' && req.url === '/user-details'){
        req.on("data" , (data) => {
            body += data;
        })

        req.on("end", () => {
            const params = new URLSearchParams(body);
            const name = params.get("username");
            const password = params.get("password");

            res.writeHead(200, {'Content-Type': 'text/plain'})
            res.end(`Name = ${name} and password = ${password}`);

            console.log(body)
        })
    }
})

server.listen(5000,() => {
    console.log("Server started running on 5000");
})