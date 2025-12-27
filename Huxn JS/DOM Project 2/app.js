let button = document.querySelectorAll(".btn");
let body = document.querySelector("body");

button.forEach((i)=>{
    i.addEventListener("click",(e)=>{
        body.style.backgroundColor = i.value;
    })
});