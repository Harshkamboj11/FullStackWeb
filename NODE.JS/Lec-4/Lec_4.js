// learning request and response and how to handle response and data 

const http = require('http');

const server = http.createServer((req, res) => {
    // Here we can change the response according to us
    // res.setHeader('Content-Type', 'text/html')
    // res.write('<html>')
    // res.write('<head><h1> hello </h1> </head>')
    // res.write('</html>')

    // Now, giving the response according to the client provided url
    if(req.url === '/home'){
        res.setHeader('Content-Type', 'text/html')
        res.write('<html>')
        res.write('<head><h1> Home page </h1> </head>')
        res.write('</html>')
        return res.end(); //we have to return them so that the header can be changed after that again
    }
    else if(req.url === '/products'){
        res.setHeader('Content-Type', 'text/html')
        res.write('<html>')
        res.write('<head><h1> Products page </h1> </head>')
        res.write('</html>')
        return res.end(); //We have to end the response after they have been sent 
    }

    //only see when there is no specific url given by the user
    res.setHeader('Content-Type', 'text/html')
    res.write('<html>')
    res.write('<head><h1> hello </h1> </head>')
    res.write('</html>')
})

const port = 4000;
server.listen(port);