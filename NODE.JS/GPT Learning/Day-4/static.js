const express = require('express')

const app = express()

app.use(express.json())

app.use((req, res, next) => {
    console.log(`Static request for ${req.url}`)
    next()
})

app.use(express.static('Day-4'))

app.listen(3000)