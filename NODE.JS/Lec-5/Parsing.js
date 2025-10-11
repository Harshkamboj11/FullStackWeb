const http = require('http');

const server = http.createServer((req,res) => {
    let body = '';
    
    if(req.method == 'GET' && req.url === '/'){
        res.setHeader('Content-Type', 'text/html')
        res.write('<html>')
        res.write('<head>')
        res.write('<form action="/submit" method="POST">')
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

    if(req.method == 'POST' && req.url === '/submit'){
        req.on("data", (chunk) => {
        body+=chunk;
        console.log(body)
    })

    req.on("end", () => {
        res.writeHead(200, ('Content-Type', 'text/plain'))
        console.log("data receieved: " + body)
        return res.end("data receieved: " + body);
    })  
    }
})

server.listen(3000)