const { error } = require('console')
const express = require('express')

const app = express()

app.get('/boom', (req,res) => {
    throw new Error('Server gets crashed')
})

app.use((err,req,res,next) => {
    console.error("Error", err.message)
    res.status(500).json({error: err.message})
})

app.listen(5000)
