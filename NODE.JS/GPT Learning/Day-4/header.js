const express = require('express')

const app = express()

app.use(express.json())

const setHeader = (req, res, next) => {
    res.setHeader('X-Powered-By', 'Harsh')
    next()
}

app.get('/', setHeader, (req, res) => {
    console.log(req.headers)
    res.send("Check headers in the response!")
})


app.listen(3000,() => {
    console.log(`http://localhost:3000`)
})