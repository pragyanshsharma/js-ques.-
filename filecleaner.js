const fs = require('fs'); //importing file system module 


const cleanFile = (filePath) => {        //function to clean file (read->clean->write                       )
    //simple readfile function calling
    fs.readFile(filePath, 'utf8', (err, data) => {     
        if (err) {
            console.error('Error reading the file:', err);
            return;
        }
        //clean the file content
        /*
          \s+ → means "one or more spaces, tabs, or newlines"
          g → means "replace all of them globally"
          ' ' → replace them with a single space
          .trim() → removes extra spaces at start and end of the file
        */
        const cleanedContent = data.replace(/\s+/g, ' ').trim();
        //now Writes the cleaned text into the same file, 'utf8' → ensures text is written in readable format.
        fs.writeFile(filePath, cleanedContent, 'utf8', (err) => {
            if (err) {
                console.error('Error writing to the file:', err);
                return;
            }
            console.log('File cleaned successfully.');
        });
    });
};


const filePath = 'file.txt'; //telling function which file to clean
cleanFile(filePath);