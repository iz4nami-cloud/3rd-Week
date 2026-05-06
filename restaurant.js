const events = require('events');

const orderSystem = new events.EventEmitter();

orderSystem.on('ready', function(orderNumber) {
    console.log(`Order #[ ${orderNumber} ] is ready! please claim it to counter`);
});

orderSystem.emit('ready', 1011);
orderSystem.emit('ready', 1021);
orderSystem.emit('ready', 1023);