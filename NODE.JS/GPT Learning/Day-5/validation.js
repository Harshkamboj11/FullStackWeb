const express = require('express')

const app = express()

app.use(express.json())

app.post('/register', (req, res) => {
    const {name, email} = req.body

    if(!name || !email){
        return res
        .status(500)
        .json({error: "Name and Email is required"})
    }

    const newUser = {
        id:Date.now(),
        name,
        email
    }

    res.status(201).json({
        message: "User registered successfully",
        user: newUser
    })
})


app.listen(5000)