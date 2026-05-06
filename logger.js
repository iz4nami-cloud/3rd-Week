const EventEmitter = require('events');
const logEmitter = new EventEmitter();

logEmitter.on('save', function() {
    console.log('Listener A: Logs "Saving to Database"...');
});

logEmitter.on('save', function(){
    console.log('Listener B: Logs "Updating UI status"...')
});

logEmitter.emit('save');