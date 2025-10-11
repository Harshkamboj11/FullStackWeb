const express = require('express')

const app = express()

app.use(express.json())

let maintaineance = true

const checkMaintaineance = (req, res, next) => {
    if(maintaineance){
        res.status(403).json('The server is under maintaineance')
    }
     else{
        next();
    }
}

app.use(checkMaintaineance)

app.get('/private', checkMaintaineance, (req,res) => {
    if(maintaineance){
        maintaineance = false
    }
    else{
        res.json('private area')
    }
})

app.listen(3000)