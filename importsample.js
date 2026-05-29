//the IMPORT is used in modern JS

import getData from './readData.js';
function readDetails(name, age)
{
    getData(name)
    getData(age)
}

readDetails("poopi","25")