/*
Write to a file
Using the fs library again, try to write to the contents of a file.
You can use the fs library to as a black box, the goal is to understand async tasks.
*/
const fs = require("fs");

console.log(fs.readFileSync("file.txt", "utf-8"));

fs.writeFileSync("file.txt", "bye world");//hello world gets written down in file.txt by writefilesync function

const q = fs.readFileSync("file.txt", "UTF-8");
console.log(q);//prints hello world






