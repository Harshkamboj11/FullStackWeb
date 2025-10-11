const express = require('express')

const app = express()

app.use(express.json())

const checkAdmin = (req, res, next) => {
    if(req.query.key === '123'){
        res.status(200).json('You are logged in as Admin')
    }

    next();
}

app.use(checkAdmin)

app.get('/', checkAdmin, (req, res) => {
    res.status(200).json(`You are on the home page. To login sign in using key as admin into the route`)
})

app.listen(3000)