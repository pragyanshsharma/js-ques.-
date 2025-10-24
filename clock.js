/*
Using `1-counter.md` or `2-counter.md` from the easy section, can you create a
clock that shows you the current machine time?

Can you make it so that it updates every second, and shows time in the following formats - 

 - HH:MM::SS (Eg. 13:45:23)

 - HH:MM::SS AM/PM (Eg 01:45:23 PM)
 */


let counter = 0;

const updateClock = () => {      //function
    const now = new Date();       //in built class object to get current date and time 

    // 24-hour format
    const hours24 = now.getHours().toString().padStart(2, '0'); //Gets hour (0–23)
    const minutes = now.getMinutes().toString().padStart(2, '0'); //Gets minutes (0–59) //.toString()	Converts number → string,.padStart(2, '0') Adds 0 in front if only 1 digit
    const seconds = now.getSeconds().toString().padStart(2, '0'); //Gets seconds (0–59)
    
    // 12-hour format
    const hours12 = ((now.getHours() + 11) % 12 + 1).toString().padStart(2, '0');
    const ampm = now.getHours() >= 12 ? 'PM' : 'AM';//If hour is 12 or more → PM Else → AM
    
    console.log(`24-hour format: ${hours24}:${minutes}:${seconds}`);
    console.log(`12-hour format: ${hours12}:${minutes}:${seconds} ${ampm}`);

    setTimeout(updateClock, 1000);
};

updateClock();
