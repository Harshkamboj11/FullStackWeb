const express = require('express')

const app = express()

app.use(express.json())

const middleWare = (req, res, next) => {
        console.log(`${req.method} ${req.url} at ${Date.now().toFixed()} `)
        next();
}

app.get('/', middleWare , (req,res) => {
    res.send('data send')
})


app.listen(3000, () => {
    console.log(`http://localhost:3000`)
})