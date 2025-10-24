//Without using setInterval, try to code a counter in Javascript. There is a hint at the bottom of the file if you get stuck.

let counter = 0;  //counter variable value = 0
const updateCounter = () => {   // function to increment counter and prints its value 
  counter++; 
  console.log(counter); 

  setTimeout(updateCounter, 1000); //after 1 sec, upadte counter gets called
};
updateCounter();         //update counter called 
