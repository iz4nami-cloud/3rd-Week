const events = require('events');

const doorEmitter = new events.EventEmitter();

doorEmitter.on('access', function (data) {
    console.log('[' + data.time + ']: Access granted to user: ' + data.name);

});

var counter = 0;
var totalEntries = 0;

const securityTimer = setInterval(function () {

    var personName = '';

    if(counter == 0) {
        personName = 'Nelson';
        counter = 1;
    } else if (counter == 1) {
        personName = 'Cherry';
        counter = 2;
    } else {
        personName = 'JV';
        counter = 0;
    }

    doorEmitter.emit ('access', {
        name: personName,
        time: '11:56 AM'
 });
      totalEntries++;

      if (totalEntries >= 5) {

        console.log('System reached maximum logs. Stopping monitor...');
        clearInterval(securityTimer);
      }
}, 3000);