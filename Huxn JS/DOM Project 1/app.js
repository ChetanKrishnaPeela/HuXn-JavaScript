let emojis = ["🤡","💩","👹"];

let emoji = document.querySelector("#emoji");
emoji.addEventListener("click",()=>{
    let random = Math.floor(Math.random()*emojis.length);
    emoji.innerText = emojis[random];
});
