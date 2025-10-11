// creating a basic node server here

const express = require('express');

const app = express();

app.get('/', (req, res) => {
    res.send("Hello, This is the homepage")
})

app.get('/about',(req, res) => {
    res.send("Hello, This is the about page")
    req.statusCode(404)
})

app.listen(5000, () => {
    console.log(`Server running at http://localhost:5000`)
})