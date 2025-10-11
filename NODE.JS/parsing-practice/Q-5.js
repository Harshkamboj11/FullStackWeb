const http = require('http');

const server = http.createServer((req, res) => {
    if(req.url === '/' && req.method === 'GET'){
        res.setHeader('Content-Type', 'text/html');
        res.write(`
            <html>
                <body>
                    <h1>Form 1</h1>
                    <form action = '/submission' method="POST">
                        <label for="username">Enter your Username</label>
                        <input name='username' type='text' id='username'>
                        <label for="password">Enter your Password</label>
                        <input name='password' type='text' id='password'>
                        <button type="submit">Submit</button>
                    </form>
                </body>
            </html>
        `)
        return res.end();
    }

    if(req.url === '/submission' && req.method === 'POST'){
        let body = '';

        req.on("data" , (chunk) => {
            body += chunk;
        })

        req.on("end", () => {
            const data = new URLSearchParams(body);
            const username = data.get('username')
            const password = data.get('password')
            console.log(username)
            console.log(password)

            if(username === 'admin' && password === '1234'){
                res.writeHead(200, {'Content-Type': 'text/plain'})
                res.write(`LOGIN SUCCESSFULL`)
                return res.end()
            }else{
                res.writeHead(200, {'Content-Type': 'text/plain'})
                res.write(`INVALID CREDIENTIALS`)
                return res.end()
            }
        })
    }
})

server.listen(5000,() => {
    console.log("Server is running");
})