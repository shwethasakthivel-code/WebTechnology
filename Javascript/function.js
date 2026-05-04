function abc(){
    console.log("hii i am from function");
}


abc()

function paraFunction(a,b,c){
    console.log(a);
    console.log(b);
    console.log(c);

    return 100
}

// paraFunction(10,20,30)

let myFun=paraFunction

// console.log(myFun);

// myFun(40,50,60)

let myFunctionvalue=paraFunction()

console.log(myFun);
console.log(myFunctionvalue);


function returnFunction(){
console.log("hii");
console.log("hello");
console.log("bye");

}

// returnFunction()

console.log(returnFunction);
console.log(returnFunction());

function addition(a,b){
    console.log(a);
    console.log(b);

    return a+b
}

console.log(addition);
console.log(addition());
console.log(addition(10,20));

function subtraction(a,b){
    console.log(a);
    console.log(b);   

    return a-b
}

console.log(subtraction(5,6));

function multiplication(a,b){
    console.log(a);
    console.log(b);

    return a*b
}

console.log(multiplication(5,5));

function defaultValue(a=10,b=40){
    console.log(a);
    console.log(b);
}

defaultValue(600,500)

function parameterObject(a){
    console.log(arguments);
}





