class file  //class is created with name file and it shud always have object
{           // whatever written inside {} is class properties

    //creating attribute and assigning value to it
    //let fileId = 20;  

    //only one constructor for one class, multiple constructor not allowed
    constructor(name)  //special function used to create object which gets invoked by itself.This has ('value')and hence called parameterized constructor
    {
        this.name = name //this keyword - indicates tat NAME attribute has a value and to access that value , 'THIS' is used
        //eg. file1, file2, file3 - 3 classes r present, each has each value. I need to access the value in file1 and to access tat I use THIS
    }
    
    //when function is created inside class, FUNCTION keyword is not necessary
    display () //here function keyword is not needed
    {
        console.log(this.name)
    }

}

//object creation for class and use CONST for object declaration
//here,const pin(object) is stored in this.name (constructor) ; this.name contructor expects a parameter called 'name'.
//based on no.of contructors with parameters, those many values shud be declared
const pin = new file("Poopi") 
// new file() ->if only this is given, interpreter will go to contructor and search for the 'name' parameter
console.log(pin.name)
pin.display()