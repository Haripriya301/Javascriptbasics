//arrays
 let myArray =[1,2,3,4,5]
 console.log(myArray)

 //to find the position, use indexing
 console.log(myArray[0])

 //to get the length of full array
 console.log(myArray.length)

 //create array of JSON objects

 let myNewArray = [
    {
        id:22,
        job:"dancer"
    },
    {
        id:29,
        job:"singer"
    }
 ]
console.log(myNewArray)

//to get the data in both arrays using indexing

console.log(myNewArray[0].id)
console.log(myNewArray[1].id)

//7/5/2026

let fruits =["apple","banana","mangostein","litchi"]
//to retrieve the fruit in position (index 2)
console.log(fruits[1])

//to add something at the end of array
fruits.push("guava")
console.log(fruits)

//to remove last element from array

fruits.pop()
console.log(fruits)

//to remove 1st index value from array
fruits.splice(1,1)//this will remove banana from array
console.log(fruits)

fruits.push("grapes")
console.log(fruits)

console.log(fruits.includes("banana"))