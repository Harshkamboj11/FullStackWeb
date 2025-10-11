// This file is importing routes from the ./Routes/product.js

const express = require('express')

const app = express();

//importing the routes
const products = require('./Routes/product')

//mounting or using the route here
app.use('/product', products)

app.get('/', (req, res) => {
    res.send("Welcome to the homepage")
})


app.listen(3000, () => {
    console.log('http://localhost:3000')
})