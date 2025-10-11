const http = require('http');

const server = http.createServer((req,res) => {
    res.setHeader('Content-Type', 'text/html')
    res.write('<html>')
    res.write('<head>')
    res.write('<a href = "/products">products </a> <br>')
    res.write('<a href = "/men">Men </a> <br>')
    res.write('<a href = "/women">Women </a> <br>')
    res.write('<a href = "/kids">Kids </a> <br>')
    res.write('</head>')
    res.write('</html>')

    if(req.url.toLowerCase() == '/products'){
        res.write('<h1>Products page</h1>')
        return res.end()
    }else if(req.url.toLowerCase() == '/men'){
        res.write('<h1>Mens page</h1>')
        return res.end()
    }else if(req.url.toLowerCase() == '/women'){
        res.write('<h1>Womens page</h1>')
        return res.end()
    }else if(req.url.toLowerCase() == '/kids'){
        res.write('<h1>Kids page</h1>')
        return res.end()
    }else{
        res.write('<h1>Welcome to Home page</h1>')
        return res.end()
    }
})

server.listen(3000,() => {
    console.log("server running on localhost 3000");
})