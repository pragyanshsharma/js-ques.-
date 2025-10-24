//We have already covered this in the second lesson, but as an easy recap try to code a counter in Javascript
//It should go up as time goes by in intervals of 1 second

let counter = 0;   //counter variable with value equals to zero 
const updateCounter = () => { //function that increments counter value and prints it 
  counter++; 
  console.log(counter);
};
setInterval(updateCounter, 1000);      //setinterval is used to repeat things again and again




















