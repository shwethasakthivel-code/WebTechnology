//! how to declare string

let str1 = 'Hello lara'
let str2 = "HI"
let str3 = "Bye"

//! how to know the length of the string

console.log(str1.length)
console.log(str2.length)
console.log(str3.length)

//! Methods of string

//! 1. toUpperCase()

console.log(str1.toUpperCase())
console.log(str1)

//! 2. toLowerCase()

console.log(str2.toLowerCase());
console.log(str2);

//! 3. charAt()
// charAt method will starts from 0 index 

console.log(str3.charAt(2));

//! 4. indexof()
// indexof is used of find the index of the character it will take the first character, if we have multiple characters on same letter also it will shown the first letter index only

console.log(str1.indexOf("l"));

//! 5. lastIndexOf()

console.log(str1.lastIndexOf("l"));

//! 6. replace()
// replace will only replace the first letter or first word

console.log(str1.replace("l","$"));

//! 7. replaceAll()
// replaceAll will replace all the letters or words we given

console.log(str1.replaceAll("l","$"));

let msg = "i am from bangalore, I love bangalore"

console.log(msg);

console.log(msg.replaceAll("bangalore","Chennai"));

//! 8. includes()

console.log(msg.includes("bangalore"));
console.log(msg.includes("Chennai"));

//! 9. concat()

console.log(str1.concat(" ",str2));

console.log(str1.concat(" ",str2," ","My name is Shwetha"));

//! 10. slice() [it will take negative values]

let wish = "happy birthday"

console.log(wish.slice(0,5)); // want to give extra 1 number in the end value for correct output (n+1)

console.log(wish.slice(6));  // after 6 th number it will take all the letters

console.log(wish.slice(-3));

console.log(wish.slice(-3,-1)); // negative numbers if we take means it will minus one number in the front (n-1)

console.log(wish.slice(4,0)); // it will not provide any output because its not take in the wrong direction

//! 11. substring() [it will not take the negative value and the negative value will converted to zero]

console.log(wish.substring(0,5));

console.log(wish.substring(6));

console.log(wish.substring(-3));

console.log(wish.substring(4,0));

//! 12. trim() [this is used to remove spaces]

let mobileName = "   Samsung"

console.log(mobileName.length);
console.log(mobileName);
console.log(mobileName.trim());

//! 13.












