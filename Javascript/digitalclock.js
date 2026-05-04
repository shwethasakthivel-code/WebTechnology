// ! Date object

let now = new Date()

console.log(now)

console.log("Now hour is", now.getHours());

console.log("Now minutes is",now.getMinutes())

console.log("Now seconds is",now.getSeconds());

console.log("Year is", now.getFullYear());

console.log(now.getMonth());  //9

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

let monthIndex = now.getMonth()
console.log("Current month is", months[monthIndex]); // 

console.log("Current month is", months[now.getMonth()]);

const days = [ "Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

console.log(now.getDay());

console.log("Current day is", days[now.getDay()]);

console.log(now.toLocaleTimeString());
console.log(now.toLocaleDateString());

let displaytime =()=>{
    let now = new Date()

    let time = now.toLocaleTimeString()

    let output = document.querySelector(".output")

    output.innerHTML = `<h2>Time is:${time}</h2>`
}

displaytime()

setInterval(displaytime,1000)










