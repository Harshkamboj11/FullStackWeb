const express = require('express')

const app = express()

app.use(express.json())

app.post('/login', (req, res) => {
    const {email, password} = req.body;

    if(!email && !password){
        return res.status(400).json({error: "Bad Request: Email & Password required"})
    }
    if(!email || !password){
        return res.status(422).json({error: "Unprocessable Entity: Both fields required"})
    }
    

    const credientials = {
        id: Date.now(),
        email,
        password
    }

    return res.status(201).json({data: credientials})
})

app.listen(5000)
