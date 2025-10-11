const fs = require('fs').promises
const event = require('events')
const emitter = new event();
const express = require('express')

const app = express();

let data = [{id:1,name:'Harsh'}]

emitter.on('noteAdd', (note) => {
    console.log(`Your note is added: ${note}`)
})

app.get('/', (req, res) => {
    async function file(){
        try {
            res.writeHead(200,{'Content-Type': 'application/json'})
            await fs.watch('data.json', JSON.stringify(data))
            emitter.emit('noteAdd',JSON.stringify(data))
            return res.end(`Data = ${JSON.stringify(data)}`)
        } catch (error) {
            return res.end(`There should be an error in printing the data.`)
            console.log('Error in writing the file' + error)
        }
    }
    file()
})

app.get('/add/:name',(req, res) => {
    const newName = req.params.name;
    data.push({id:Date.now(), name:newName})
    fs.writeFile('data.json', JSON.stringify(data))
    res.send(`data = ${JSON.stringify(data)}`)
    console.log(newName)
})

app.get('/remove/:id',(req, res) => {
    const id = Number(req.params.id);
    data = data.filter(item => item.id != id)
    console.log(id) 
    res.writeHead(200, {'Content-Type': 'application/json'})
    return res.end(`Data = ${JSON.stringify(data)}`)
})

app.listen(5000, () => {
    console.log(`http://localhost:5000`);
})