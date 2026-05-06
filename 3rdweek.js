const events = require('events');

const myEmitter = new events.EventEmitter();

myEmitter.on('login', function(user) {
    console.log(`Node Event: ${user} has just logged into the server`);


});


myEmitter.emit('login', 'nelson');