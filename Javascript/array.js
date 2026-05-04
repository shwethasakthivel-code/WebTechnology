let arr = [10, true, "html", [20,"CSS"]]

console.log(arr);
console.log(arr[2]);

//! 1. Length

console.log(arr.length);

//! 2. array method

let marks = [80,90,78,58]

marks.push(99)  // Push will add one element in the end

console.log(marks);

//! 3. Pop

let fruits = ['apple','banana','orange','lemon']

fruits.pop() // Pop will remove one element in the end

console.log(fruits);

//! 4. Unshift()

let cartoon = ['tom','ben10','jerry','doremon']

cartoon.unshift("shwetha") // Unshift will add the given element in the front

console.log(cartoon);

//! 5. Shift()

let laptops = ['HP','Lenovo','acer','dell']

laptops.shift() // Shift will remove the first element in the front

console.log(laptops);

//! 6. includes

// It is used to know the given element is present or not, if the element is present it will return true else it will return false.

console.log(laptops.includes("dell"));
console.log(laptops.includes("HP"));

//! 7. indexof()

// Indexof will shown the first 20th index value

let numbers = [10,20,30,40,50,60,70,20,90,100]

console.log(numbers.indexOf(20));

//! 8. lastindexof()

// Lastindexof will shown the last 20th index value

console.log(numbers.lastIndexOf(20));

//! 9. reverse

numbers.reverse()

console.log(numbers);

//! 10. concat()

let sub1 = ["html","css","javascript"]
let sub2 = ["java","python"]

console.log(sub1.concat(sub2));








