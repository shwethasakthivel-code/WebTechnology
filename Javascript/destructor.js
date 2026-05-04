// ! Object destructure

let student = {
    sname: "rahul",
    age: 21,
    PhNo: 3456789234 
}

let {sname,age,PhNo} = student //object
//let {age,PhNo,sname} = student // order is not matter for object destructor

console.log(sname);
console.log(PhNo);

// ! spread operator (...) // store array into a array means we can do spread operator

let arr1 = [3,4,5,6]
let arr2 = [90,50,40,30]
//let arr3 = [arr1, arr2] // this will not work

let arr3 = [...arr1, ...arr2]

console.log(arr3);

let anotherarray = [...arr1, 10]

console.log(anotherarray);

let anotherstudent = {...student, isStudent:true}

console.log(anotherstudent);

// ! Reset operator (...)

let display =(a,b,...c)=>{ // at the end only we can do not in the first or middle
    console.log(c);
    
}

display(10,20,30,40,50,60,70,80,90)


/*let display = (a,b, ...c)=>{
    console.log(a); //10
    console.log(b); //20
    console.log(c); 
    console.log(c[0]); //40
    
}*/

/*let display =(a,b,c)=>{
    console.log(a,b,c);
    
}*/ // we can do like this also

// ! Shallow copy and deep copy 
// can't preform both anyone only

let arr4 = ['html','css','js','react']
  
//let copy = arr4  //! shallow copy
//let copy = [..arr4]

let copy = JSON.parse(  JSON.stringify(arr4))  //Correct
copy.push("Python")

arr4.shift()

console.log(copy);
console.log(arr4);






