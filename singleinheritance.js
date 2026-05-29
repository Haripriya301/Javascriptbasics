class Comicons
{
    constructor (name )
    {
        this.name = name
    }

    display()
    {
        console.log(this.name)
    }

    getDetails()
    {
        return(this.name)
    }
}

//super keyword is used to acquire any properties from parent class
class Library extends Comicons
{
    constructor (name)

    {
        super(name) //to acquire the parent class constructor, super keyword is used
        this.name = name
    }

    display()
    {
        console.log("Fairytales")
        console.log("Book name is " + this.name)
    }
}

const lib = new Library("Cinderella")
lib.display()
