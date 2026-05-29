//const fs = require ('fs');
import fs from 'fs'

fs.readFile('output.txt', 'utf8',(err, data) => //utf8 converts file into readable format;(err, data)
{

    if(err)
    {
        console.log(err)
        return; //stops execution if there is an error
    }

    console.log(data)
});

fs.writeFile('output.txt','Playwright test passed',(err) => 
{
    
    if(err)
    {
        console.log(err)
        return 
    }
    console.log("file written successfully")
})