// In this file, I'll be returning a json response according to the order id and item id

const express = require('express')

const app = express()

app.get('/', (req,res) => {
    res.send('<a href = "/order/:orderId/items/:itemId">Click to view order details </a>')
})
.get('/order/:orderId/items/:itemId', (req,res) => {
    const {orderId , itemId} = req.params
    res.send(`<h1>Your order id is ${orderId} and item id is ${itemId}</h1>`)
})

app.listen(3000, () => {
    console.log(`Running at http://localhost:3000`)
})