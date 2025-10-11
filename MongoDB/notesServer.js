const express = require('express')
const mongoose = require('mongoose')

const app = express()

require('dotenv').config()

const notesRoute = require('./routes/notesRoutes')

app.use(express.json())

mongoose.connect(process.env.MONGODB_URL)
    .then(() => {
        console.log('DB connected successfully')
    })
    .catch((errr) => {
        console.log(`Unable to connect to DB - ${errr}`)
    })

app.use('/notes', notesRoute)

app.listen(process.env.NOTES_PORT, () => {
    console.log(`http://localhost:${process.env.NOTES_PORT}`)
})