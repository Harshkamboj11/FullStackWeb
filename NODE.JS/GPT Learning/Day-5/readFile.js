const express = require('express')
const fs = require('fs').promises

const app = express()

app.get('/data', async (req, res) => {
    try {
        const data = await fs.readFile('data.txt','utf-8')
        res.status(200).json({data});
    } catch (err) {
        res.status(500).json({error: err.message})
    }
})


app.listen(5000)