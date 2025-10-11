const mongoose = require('mongoose')

const notesSchema = new mongoose.Schema({
    subject:{type:String, required:true, unique:true},
    completed:{type:Boolean, required:true},
    teacher:{type:String, required:true}
})

const note = mongoose.model('Notes', notesSchema)

module.exports = note