const express = require('express')

const app = express()

app.use(express.json())

const timer = (req, res, next) => {
    const start = Date.now()
    res.on('finish', () => {
        const timeTaken = Date.now() - start
        console.log(`Total time taken to process the request = ${timeTaken}`)
    })

    next()
}

app.use(timer)

app.get('/', timer, (req, res) => {
    res.status(200).json('You are on the home page')
})

app.listen(3000)