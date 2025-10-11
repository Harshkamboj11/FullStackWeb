const { json } = require('body-parser')
const express = require('express')

const app = express()

app.get('/search', (req, res) => {
    const query = req.query
    res.send(query)
})


app.listen(3000 , () => {
    console.log(`http://localhost:3000/search`)
})