const express = require('express')
require('dotenv').config()

const userRoutes = require('./routes/userRoutes')
const mongoose = require('mongoose')

const app = express()

app.use(express.json())

// console.log(process.env.MONGODB_URL)

mongoose.connect(process.env.MONGODB_URL)
    .then(() => {
        console.log('DataBase connected')
    })
    .catch((err) => {
        console.log(`Error while connecting to database : ${err}`)
    })

app.use('/users', userRoutes)

app.listen(process.env.PORT, () => {
    console.log(`http://localhost:${process.env.PORT}`)
})