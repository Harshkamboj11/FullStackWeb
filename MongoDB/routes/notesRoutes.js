const express = require('express')
const mongoose = require('mongoose')

const router = express.Router()
const notes = require('../models/notesModel')

router.get('/', async (req, res) => {
    try {
        const note = await notes.find()

        if(note.length === 0){
            res.status(422).json({error:'Database is empty - No notes found'})
            // console.log('notesss')
            return
        }
        res.status(200).json({Notes : note})
        console.log(`all notes`)
    } catch (error) {
        res.status(422).json({err : `Something went wrong - ${error}`})
    }
})

router.post('/', async (req, res) => {
    const {subject, completed, teacher} = req.body

    // if(!subject || !completed || !teacher){
    //     res.json(422).json({Error: 'All the fields are mandatory'})
    //     return
    // }

    try {
        const newNote = await notes.create({subject, teacher, completed})
        res.status(200).json({message: 'Note created successfully'})
        console.log('created note')
    } catch (error) {
        res.status(422).json({Error: `Unable to create a new note - ${error}`})
    }
})

router.get('/:id', async (req, res) => {
    const id = req.params.id
    try {
        const note = await notes.findById(id)
        if(note  == null){
            res.status(422).json({Error: `not found by the id`})
            return
        }
        console.log(note)
        res.status(200).json({Note: note})
    } catch (error) {
        res.status(422).json({Error: `Something went wrong - ${error}`})
    }
})

router.put('/:id', async (req, res) => {
    const id = req.params.id
    const {subject, completed, teacher} = req.body

    if(!subject || !completed || !teacher){
        return res.status(422).json({Error: 'All the fields are required'})
    }

    try {
        const newNote = await notes.findByIdAndUpdate(
            id,
            {subject, completed, teacher},
            {new: true}
        )

        if(!newNote){
            return res.status(422).json({Error: 'No note found'})
        }
        res.status(200).json({message: `Note updated successfully`})
    }
    catch (error) {
        res.status(422).json({Error: `Something went wrong - ${error}`})
    }
})

router.delete('/:id', async (req, res) => {
    const id = req.params.id

    try {
        const deleteNote = await notes.findByIdAndDelete(id)
        res.status(200).json({message: 'Note deleted successfully'})
    } catch (error) {
        res.status(422).json({message: `Something went wrong - ${error}`})
    }
})

module.exports = router