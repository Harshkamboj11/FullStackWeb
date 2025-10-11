const http = require('http');

const server = http.createServer((req, res) => {
    if(req.url === '/' && req.method === 'GET'){
        res.writeHead(200, {'Content-Type': 'text/html'});
        return res.end('This is the homepage and my first ever create server.');
    }

    else if(req.url === '/time' && req.method === 'GET'){
        res.writeHead(200, {'Content-Type': 'text/html'});
        return res.end(JSON.stringify({ time : new Date().toISOString()}));
    }
    
    else if(req.url === '/about' && req.method === 'GET'){
        res.setHeader('Content-Type', 'text/html');
        res.write(`<html>
                        <h1> About page </h1>
                        <p>This is Harsh learning Node.js Day 1</p>
                   </html>`
        )

        return res.end();
    }

    else if(req.url === '/echo' && req.method === 'POST'){
        let body = '';

        req.on('data', (chunk) => {
            body+=chunk;
        })

        req.on('end', () => {
            const parsedData = JSON.parse(body);
            res.writeHead(200, {'Content-Type': 'application/json'})
            return res.end(JSON.stringify({Receieved: parsedData}))
            console.log(data)
        })
    }
    
    else{
        res.writeHead(404, {'Content-Type': 'text/plain'});
        return res.end('404 Page Not Found!!');
    }
})

const PORT = 5000;

server.listen(PORT,() => {
    console.log(`Server is running at http://localhost:${PORT}`);
})