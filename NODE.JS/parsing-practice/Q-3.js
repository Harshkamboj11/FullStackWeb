const http = require('http')
const fs = require('fs');
const {URLSearchParams} = require('url');
const { parse } = require('path');

const server = http.createServer((req, res) => {
    if(req.url === '/' && req.method === 'GET'){
        res.setHeader('Content-Type', 'text/html');
        res.write(`
            <html>
                <body>
                    <h1>Form 1</h1>
                    <form action = '/details' method="POST">
                        <label for="username">Enter UserName</label>
                        <input name='username' type='text' id='username'>
                        <button type="submit">Submit</button>
                    </form>
                </body>
            </html>
        `)
        return res.end();
    }

    if(req.url === '/details' && req.method === 'POST'){
        let body = '';

        req.on("data", (chunk) => {
            body += chunk;
        });

        req.on("end", () => {
            const para = new URLSearchParams(body);
            const userName = para.get('username')
            console.log(userName);

            try {
                fs.writeFileSync('q3-userName.txt', `The Entered UserName is ${userName}`);
            } catch (error) {
                console.log('Error writing to the file', error);
            }

            res.writeHead(200, {'Content-Type': 'text/plain'});
            res.write(`UserName submitted successfully`);
            return res.end();

        })
    }


})

const PORT = 5000;
server.listen(PORT,() => {
    console.log("Server started running at port " + PORT);
})