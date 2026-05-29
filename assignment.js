//1. Create JSON objects of employee details and access the deparment in the object

const employeeDetails = {

    id:11,
    department:"IT",
    name:"dan"
}
console.log(employeeDetails.department)

//2. Array of JSON objects that has 2 vehicles with engine type, mileage, EV or NOT.
// Access engine type of 2nd vechicle.

let vehicleDetails=
[{

    engineType : "W engine",
    mileage : "26Kmpl",
    EV :"YES"
},

{
    
    engineType : "K engine",
    mileage : "10kmpl",
    EV: "NO"

}]

console.log(vehicleDetails[1].engineType)

//3. Array of 6 vegetables and access the 3rd one in the array

let vegetables = ["carrot","cucumber","Cauliflower","Potato","Broccoli","Spinach"]
console.log(vegetables[2])