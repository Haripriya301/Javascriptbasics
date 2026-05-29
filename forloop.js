for(i=0; i<=10; i+=2)   //i++ means i+1
    {
        if(i==6){
            break;
        }
        console.log(i)
    }     

    //2,4,6,8,10

for(i=2; i<=10; i+=2){

    console.log(i)
}
//11.05.2026

//while loop

let j=1

while(j<=10 ){

//actions
console.log(j)
j= j+1  // if this condition is not mentioned, it will loop till infinity 

}

//do while loop - exit loop, condition is given at end

console.log("blueeeeee")

let k=20;

do{
    if(k==23)
    {
         k=k+1;
        continue; // skip this condition alone and enter the loop
    }
    console.log(k)
    k=k+1;
}
while(k<=25)// here, 30 gets printed eventhoug condiiton does not match because here statement shud be executed atleast once
//so 30 is printed

//to break/control loop- use loop control statemnts

//break and continue