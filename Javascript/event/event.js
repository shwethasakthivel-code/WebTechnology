// ! Onclick event

let display=()=>{
    alert("button is clicked")
}

// ! Double click event

let display2=()=>{
    alert("Hello everyone")
}

// ! 

let changecolor=()=>{
    let card = document.querySelector(".card")
    card[0].computedStyleMap.background = "red"
    console.log("hello");
    
}

let changecolor2=()=>{
    let card2 = document.querySelector(".card2")
    card2.style.backgroundColor="green"
}

let cc=()=>{
    let card2 = document.querySelector(".card2")
    card2.style.backgroundColor="violet"

     // alert="onmouse leave"
}

let changetext=()=>{
    let card3 = document.querySelector(".card3")
}

// let copytext=()=>{
//     let card3 = document.querySelector(".card3")
//     let text = card3.innerHTML
//     let card4 = document.querySelector(".card4")
//     card4.innerHTML = text
//     c3.innerHTML = ""
// }

let copyText =()=>{

    let card3 = document.querySelector(".card3")
    let code = card3.innerHTML 

    if(code != "")
    {
        let card4 = document.querySelector(".card4")
    
        card4.innerHTML = code
    
        card3.innerHTML = ""
    }
   
    console.log("copy done")
}

// ! Event listener

// i> we have to target the element
// ii> addEventListener("eventname",cb)
//iii> This callback function will take one parameter

let btn = document.getElementById("btn")

console.log(btn)

btn.addEventListener("click",()=>{
    alert("btn has clicked")
})

let card5 = document.querySelector(".card5")

card5.addEventListener("mouseover",()=>{
    card5.style.backgroundColor="green"
})

card5.addEventListener("mouseout",()=>{
    card5.style.backgroundColor="red"
})

// ! Form event

let form = document.querySelector("form")

console.log(form)

form.addEventListener("submit",(e)=>{
    e.preventDefault()

    let username = document.getElementById("username").value
    let userpass = document.getElementById("userpass").value

    console.log(username,userpass);
    
    console.log("Submitted....");
    
})
