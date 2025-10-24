/*
  Implement a class `Calculator` having below methods
    - initialise a result variable in the constructor and keep updating it after every arithmetic operation
    - add: takes a number and adds it to the result
    - subtract: takes a number and subtracts it from the result
    - multiply: takes a number and multiply it to the result
    - divide: takes a number and divide it to the result
    - clear: makes the `result` variable to 0
    - getResult: returns the value of `result` variable
    - calculate: takes a string expression which can take multi-arithmetic operations and give its result
      example input: `10 +   2 *    (   6 - (4 + 1) / 2) + 7`
      Points to Note: 
        1. the input can have multiple continuous spaces, you're supposed to avoid them and parse the expression correctly
        2. the input can have invalid non-numerical characters like `5 + abc`, you're supposed to throw error for such inputs

  Once you've implemented the logic, test your code by running
*/
class Calculator {        //class calculator 
    constructor() {
      this.result = 0;      //will start with result 0
    }
  
    add(number) {           //addition operation
      this.result += number;
    }
  
    subtract(number) {         //subtraction operation
      this.result -= number;
    }
  
    multiply(number) {       //multiplication operation 
      this.result *= number;
    }
  
    divide(number) {         //division operation
      if (number === 0) {            //if invalid number
        throw new Error("Invalid expression: Division by zero");
      }
      this.result /= number;       //otherwise divide
    }
  
    clear() {                 //resets calculator back to zero 
      this.result = 0;
    }
  
    getResult(){              //prints value inside result 
          return this.result;
    }
    calculate(inputExpression) {
      const temp = inputExpression;         //copying input 
      const cleanedExpression = temp.replace(/\s+/g, '');    //removes spaces
      const isValidExpression = /^[0-9+\-*/().]+$/.test(cleanedExpression);  //checking if it contains only valid characters
    
      if (!isValidExpression) {
        throw new Error("Invalid expression.");      //if invalid expression given 
      }
    
      try {
        this.result = eval(inputExpression); //built-in eval() function executes the math inside the string
      } catch (error) {
        throw new Error("Invalid expression.");   //if it catches invalid expression 
      }
    
      if (this.result === Infinity) {
        throw new Error("Cannot divide a number by 0."); //in js n/0=infinity 
      }
    
      return this.result;    //prints result 
    }
    
  }
  
  module.exports = Calculator;
  