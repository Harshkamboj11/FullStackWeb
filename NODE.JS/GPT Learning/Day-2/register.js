const event = require('events')

const emitter = new event()

emitter.on('userRegistered',(name) => {
    console.log(`New User Registered: ${name}`);
})

emitter.emit('userRegistered','Harsh');

emitter.on('deleteUser', (name) => {
    console.log(`User deleted successfully: ${name}`)
})

emitter.emit('deleteUser','Harsh')