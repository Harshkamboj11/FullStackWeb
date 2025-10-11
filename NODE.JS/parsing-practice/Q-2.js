const http = require('http');
const { URLSearchParams } = require('url');

const server = http.createServer((req, res) => {
    let body = "";

    if(req.url === '/' && req.method === 'GET'){
        res.setHeader('Content-Type', 'text/html');
        res.write(`
            <html>
                <body>
                    <a href='/about'>about</a>
                    <br>
                    <a href='/contact'>contact</a>
                </body>
            </html>
        `)
        return res.end();
    }

    if(req.url === '/about' && req.method === 'GET'){
        res.setHeader('Content-Type', 'text/html');
        res.write(`
            <html>
                <body>
                    <h1> Hello, My name is Harsh</h1>
                </body>
            </html>
        `)
        return res.end();
    }

    if(req.url === '/contact' && req.method === 'GET'){
        res.setHeader('Content-Type', 'text/html');
        res.write(`
            <html>
                <body>
                    <h1>Form 1</h1>
                    <form action = '/details' method="POST">
                        <label for="message">Enter your message</label>
                        <input name='message' type='text' id='message'>
                        <button type="submit">Submit</button>
                    </form>
                </body>
            </html>
        `)
        return res.end();
    }
    if(req.url === '/details' && req.method === "POST"){
            req.on("data", (chunk) =>{
                body+=chunk;
            })

            req.on("end" , () => {
                const data = new URLSearchParams(body);
                const message = data.get("message");
                res.writeHead('Content-Type', 'text/plain')
                res.write(`Your message is ${message}`);
                console.log(`Your message is: ${message}`);
                return res.end()
            })
    }
})

    

server.listen(5000)