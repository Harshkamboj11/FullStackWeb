const http = require('http');
const url = require('url');
let notes = [{id:1,name:'harsh'}];
const server = http.createServer((req, res) => {

    if(req.url === '/notes' && req.method === 'GET'){
        res.writeHead(200, {'content-type': 'application/json'});
        return res.end(`Notes = ${JSON.stringify(notes)}`)
    }
    else if(req.url === '/notes' && req.method === 'POST'){
        let body = '';

        req.on('data', (chunk) => {
            body+=chunk
        })
        req.on('end', () => {
            const parsedData = JSON.parse(body)
            parsedData.id = Date.now();

            notes.push(parsedData);
            res.writeHead(200, {'content-type': 'application/json'});
            return res.end(`Notes = ${JSON.stringify(notes)}`)
        })
    }
    else{
        const splittedURL = req.url.split('/')[2];
        const id = Number(splittedURL);

        console.log(id)
        notes = notes.filter(note => note.id != id);

        return res.end(JSON.stringify(notes));
    }
})

const PORT = 2000;

server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
})