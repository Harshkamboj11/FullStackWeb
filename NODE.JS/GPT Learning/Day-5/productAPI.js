    const express = require('express')

    const app = express()

    app.use(express.json())

    app.post('/products', (req, res, next) => {
        const {name, price} = req.body

        if(isNaN(price)){
            // res.status(400).json({error: "Bad request"})
            let error = new Error("bad request")
            error.status = 400
            return next(error)
        }

        if(Number(price)<=0){
            // res.status(422).json({error: "Unprocessable entity"})
            let error = new Error("Unprocessable entity")
            error.status = 422
            return next(error)
        }

        const product = {
            id:Date.now().toLocaleString(),
            name,
            price
        }

        return res.status(201).json({product: product})
    })

    app.use((err, req, res, next) => {
        console.error(err.message);
        res.status(err.status || 500).json({
            message: false,
            error: err.message || "Something went wrong"
        })
    })

    app.listen(5000)
