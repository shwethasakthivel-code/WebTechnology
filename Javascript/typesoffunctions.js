// Annonymus function
// function (){
//     console.log("Hii");   
// }

// Named funtion
// function nameFunction(){
//     console.log("I am named function");
// }
// nameFunction()

// Function with expression annonymus****we will this only not the function with expression in named function
// let iamfunctionwithexpression=function(){
// console.log("I am function with expression");
// }

// How to call the function for function with expression-1 way
// iamfunctionwithexpression()

//function with expression with named function
// let iamfunexpression=function abc(){
//     console.log("I am function with named function");
// }
// iamfunexpression()

// IIFE - immedietly invoked function expression
// (declaring the function) (invoking the function) 
(
    function(){
        console.log("I am IIFE");
        
    }
)()

// For multiple line of arrow code
let arrow=()=>{
    console.log("I am arrow function");
    
}
arrow()

// For single line of arrow code ( we don't want to put Curly braces)
let arrowWithoutCurlyBraces=()=>console.log("I am also arrow function");
arrowWithoutCurlyBraces()

// for passing with values also
let arrowWithArgument=(a,b)=>{
    console.log(a+b);
    
}
arrowWithArgument(10,20)

// for passing values with single values
let singleArgument=a=>console.log(a*2);
singleArgument(10)


let arrowwithReturn=(a,b)=>{
console.log(a);
console.log(b);

return a*b;
}

console.log(arrowwithReturn(10,5));

let subArrow=(a,b)=>a-b
console.log(subArrow(50,5));

let cubeofArrow=a=>a*a*a
console.log(cubeofArrow(10));



