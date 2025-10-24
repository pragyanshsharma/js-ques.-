/*
  Implement a function `countVowels` that takes a string as an argument and returns the number of vowels in the string.
  Note: Consider both uppercase and lowercase vowels ('a', 'e', 'i', 'o', 'u').

  Once you've implemented the logic, test your code by running
*/

function countVowels(str) {     //function called countvowels having one argument string to check 
    const vowels = 'aeiouAEIOU';     // constant variable having a string value of vowels in lowercase and uppercase
    let count = 0;                 // count with zero value at start
  
    for (let char of str) {        //go through every character in the string one by one. 
        if (vowels.includes(char)) { //Does the string 'aeiouAEIOU' contain this character?”
            count++;                //if yes count +=1
        }
    }
  
    return count;               //return count value 
  }
  
  module.exports = countVowels;