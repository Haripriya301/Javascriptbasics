//hiding of data is called encapsulation 


class Atm //class name shud always start with caps
{
    #balance = 2000; //let, var is not mandatory inside class. this is the global variable and no need to use let, var for global variable
    // balance variable is changed to private variable by adding # and accessed only inside ATM class

    constructor (amount) //to access different values of objects, we use this amount contructor
    {
        this.amount = amount
    }
   
    //3 modes- public, private, protected

    deposit() //# represent private function/ variable. can be accessed only inside the class and not accessed outside class
    {
        return (this.#balance+ this.amount)
    }

    getBalance() //calls the deposit function internally, deposit is accessed inside the class ATM
    {
        let total = this.deposit()
        //console.log(total)
        return(total)
    }
    newBalance()
    {
        let amnt = 10000
        let newBal = amnt + this.getBalance()
        console.log(newBal)
    }
}

const final = new Atm(3000)
final.getBalance()
final.newBalance()
