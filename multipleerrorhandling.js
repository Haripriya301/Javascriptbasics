
function createJson()//we have some protocols for JSON formats. when we use parse, we have a conversion code or unicode which is UTF8
//*only data thru UTF8 is considered valid, in the below code (catch (err)) this unicode is missing hence we get syntax error
{
    try 
    {
            //let data = JSON.parse("{id:23}") //here, if we give ;semi colon instead of :colon , it will give syntax error or reference error will come
            //console.log(x) //here x is not defined or declared hence getting reference error
            const time = {"id":33, 
                        "name":"Prana"}
            JSON.stringify(time)
            JSON.parse(time)
            console.log(time)
    }
    catch (err)
    {
        if(err instanceof SyntaxError) // built in error exceptions, see above definiton for UTF8*
        {
            console.log("Syntax error occured")
        }
        else if(err instanceof ReferenceError)
        {
            console.log("Reference error occured")
        }
    }
}
createJson()