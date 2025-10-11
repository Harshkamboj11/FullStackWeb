// by using emitter we can make our custom events, that's why it is used in node 

const event = require('events')

const emitter = new event();

emitter.on('greet', (name) => {
    console.log(`Hello, ${name}`)
})

emitter.emit('greet', 'Harsh')