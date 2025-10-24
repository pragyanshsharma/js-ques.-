/*
 * Write a function that halts the JS thread (make it busy wait) for a given number of milliseconds.
 * During this time the thread should not be able to do anything else.
 * the function should return a promise just like before
 */


function sleep(milliseconds) {
    return new Promise((resolve) => {
        let startTime = new Date().getTime();    //storing current time in milliseconds
        /*
        This is a tight loop that continuously checks the clock.
It does nothing else except compare current time and start time.
The condition stays true until enough milliseconds have passed.
During this time, JS thread is completely blocked —
no events, no setTimeout callbacks, no rendering, no logging — nothing.
So the main thread is “frozen”. */
        while (new Date().getTime() < startTime + milliseconds);
        resolve();
    });
}

module.exports = sleep;
module.exports = sleep;