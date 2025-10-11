const express = require('express')

const app = express()

app.use(express.json())

const checkKey = (req, res, next) => {
    if(req.query.key === '123'){
        next()
    }
    else{
        res.json('Invalid logging key')
    }
}

app.use(checkKey)

app.get('/', checkKey, (req,res) => {
    res.send('private area')
})

app.listen(3000)