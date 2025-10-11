const express = require('express')
const router = express.Router()

const user = require('../models/userModel')

//CREATE (POST)
router.post('/',async (req, res) => {
    try{
        const {name, age, email} = req.body
        console.log(name)
        const User = await user.create({name,age,email})
        res.status(200).json(`successfully inserted data - ${User}`)
        console.log('data sent')
    }
    catch (err){
        res.status(400).json({error: `Error in posting the data - ${err}`})
    }
})

// READ (GET ALL)
router.get('/', async (req, res) => {
    try {
        const User = await user.find()
        res.status(200).json(User)
        console.log('Read all')
    } catch (err) {
        res.status(400).json({error : `Unable to fetch users - ${err}`})
    }
})

// READ (GET BY ONE)
router.get('/:id',async (req, res) => {
    try {
        const id = req.params.id
        const User = await user.findById(id)
        console.log(id)
        if(!User){
            return res.json(404).json({message: `There is no user found with id - ${id}`})
        }
        res.status(200).json(User)
        console.log('Read')
    } catch (error) {
        res.status(422).json({error: `Something went wrong - ${error}`})
    }
})

//UPDATE (PUT)
router.put('/:id', async (req, res) => {
    try {
        const {name, age, email} = req.body
        const updateUser = await user.findByIdAndUpdate(
            req.params.id,
            {name, age, email},
            {new: true}
        )
        res.status(200).json(updateUser) 
        console.log('updated')
    } catch (error) {
        res.status(422).json({error: `Something went wrong - ${error}`})
    }
})

// DELETE (DELETE)
router.delete('/:id',async (req, res) => {
    try {
        const id = req.params.id
        const deleteUser = await user.findByIdAndDelete(id)
        res.status(200).json({message: `User deleted successfully - ${deleteUser}`})
        console.log('deleted')
    } catch (error) {
        res.status(422).json({error: `Something went wrong - ${error}`})
    }
})

module.exports = router