//non primitive data types
const studentDetails={
    id:14,
    name:"poopi",
    age:22
}
console.log(studentDetails)
console.log(typeof(studentDetails))
console.log(studentDetails.age)
console.log(studentDetails['name'])

//to add additional objects into json

studentDetails.grade=99
console.log(studentDetails)

//to update any object (most;y not done)
studentDetails.age=33
console.log(studentDetails)