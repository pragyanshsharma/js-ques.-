/*
  Write a function `findLargestElement` that takes an array of numbers and returns the largest element.
  Example:
  - Input: [3, 7, 2, 9, 1]
  - Output: 9
*/

function findLargestElement(numbers) {
  /*
  If your array is [3, 7, 2, 9, 1],
  you start by saying:
  “Let’s assume 3 is the biggest number for now.”
  */
    let max = numbers[0];
  
    for (let i = 1; i < numbers.length; i++) {    //since max=0, i will start from 1.
      if (numbers[i] > max)          //if current number > max
        max = numbers[i];          //replacing max with current number
    }
 // console.log(max)
    return max;
  }
  //console.log(findLargestElement([-4,-5,-6,-8]));
module.exports = findLargestElement;