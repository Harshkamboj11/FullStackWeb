const express = require('express')

const app = express()

app.use(express.json())

const handleBlocked = (req, res, next) => {
    if(req.url === '/blocked'){
        return res.status(403).json('The given route is blocked due to some malcious activities')
    }

    next()
}
app.use(handleBlocked)

app.get('/', handleBlocked, (req, res) => {
    res.send('You are at the home page.')
})

app.listen(3000)