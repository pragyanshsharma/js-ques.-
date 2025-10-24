/*
  Write a function `isAnagram` which takes 2 parameters and returns true/false if those are anagrams or not.
  What's Anagram?
  - A word, phrase, or name formed by rearranging the letters of another, such as spar, formed from rasp.
*/

function isAnagram(str1, str2) {                      //isAnagram function takes two arguments as inputs respectively
  // remove all non-alphabet characters and convert to lowercase
  const normalize = (str) =>                    //helper function to clean and prepare the strings str1 and str2 
    str.replace(/[^a-z0-9]/gi, "").toLowerCase().split("").sort().join("");//replace(/[^a-z0-9]/gi, "") removes non-letters and non-number characters, toLowerCase() converts into lowercase, split("") splits a string into array, sort() sorts the array in alphabetical order, join("") joins array back to string 

  return normalize(str1) === normalize(str2);  //comparing, if equal, true, otherwise false
}

module.exports = isAnagram;
