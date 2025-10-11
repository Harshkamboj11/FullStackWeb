// making a basic app which share the response according to the id given in the url

const express = require('express')

const app = express()

app.get('/students/:id', (req, res) => {
    const id = req.params.id
    res.send(`Student id is ${id}`)
})
.get('/', (req, res) => {
    res.send(`You are at the home page.`)
})

app.listen(3000, () => {
    console.log(`Running on http://localhost:3000`)
})