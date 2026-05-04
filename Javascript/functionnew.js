//! how to declare function

//! 1. Named function

function add(a,b)
{
    console.log("I am add function")
    console.log(a+b)
    
}
add(50,85)
add(67,88)

//! 2. Function with return statement

function sub(a,b)
{
    return a - b
}

let result = sub(6,8)
console.log(result);

//! 3. Anonymous function [anonymous function can't be excuted so we give name to that function then we use it]

// function()
// {
//     console.log("i am one function...");
// }

let multiply = function(a,b)
{
    console.log("i am one function...");
    console.log(a*b);
    
}
multiply()
multiply(60,80)

//! 4. Arrow function

let division = (a,b) =>
{
    console.log(a / b); 
}
division(10,5)

//! 5. Nested function

let outer = () =>{
console.log("I am outer function");

   let inner = () =>{
    console.log("I am inner function");
   }
   inner() // if we call next to the outer means it will shown because we want to call inside the inner only not outside
}
outer()

//! 6. Lexical scopping ****

// In nested function inner function can access all the properties of outer function but the outer function can't access the property of inner function, this is called lexical scopping.

let parent = () =>{

    let bike = "Hero"

    let child = () =>{
        let mobile = "Iphone"

        console.log("My phone name is ",mobile);
        console.log("My father bike name is ",bike);
    }

    // console.log("my son mobile name is ", mobile);
    child()
}
parent()

//! 7. Higher order function and callback function *****

// Any function that takes another function as parameter is called higher order function.

// The function we are sending to the higher order function as a parameter is called callback function.

let hi = () =>{
console.log("I am hii function....");

}

let hello = (a) =>{
a()
}

hello(hi)

hello(()=>{
console.log("I am another one function going to hello function");
})

    

