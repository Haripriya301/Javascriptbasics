//function overloading is one kind of polymorphism

function add(a,b,c) //these are formal parameters
{
    if(c === undefined) //===comparing the value and data type of value; == comparing only value; if no values are assigned, datatype is undefined
    {
        console.log(a + b)
    }

    else
    {
        console.log(a + b + c)
    }
}
add(10,20,30)
add(34,44)
//here, c=== undefined is not satisfied as c has one vale(30) hence if condition failed, so moving to else and adding all 3
// in 2nd function, add(34,44) here c is not having values hence it is undefined so if condition is passed ->34+44 = 78