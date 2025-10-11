const express = require('express')

//imports routes
const router = express.Router();

const app = express()

router.get('/', (req, res) => {
    res.json([
        { id: 1, name: 'Laptop' },
        { id: 2, name: 'Phone' }
    ])
})

router.get('/:id', (req, res) => {
    const id = req.params.id
    res.json({ message: `Product with id ${id}` })
})


router.post('/', (req, res) => {
    res.json({ message: 'New product added!' })
})

module.exports = router