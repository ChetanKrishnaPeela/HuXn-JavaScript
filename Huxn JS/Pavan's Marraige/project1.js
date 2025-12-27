let pavangfs = ["zia reddy","anushka reddy","sarvani reddy","appu reddy","nivya reddy","akshitha reddy","sharmishta reddy","jesica reddy","sanvi reddy","tanuja reddy","vanisha reddy", "yogi reddy"];
let map = new Map([["zia reddy","lamaallem.mp3"],
        ["anushka reddy","bihar.mp3"],
        ["sarvani reddy","fatima-lamaallem-fatima-mp3pm_PxU89T2C.mp3"],
        ["appu reddy","fatima-lamaallem-fatima-mp3pm_PxU89T2C.mp3"],
        ["nivya reddy","fatima-lamaallem-fatima-mp3pm_PxU89T2C.mp3"],
        ["akshitha reddy","fatima-lamaallem-fatima-mp3pm_PxU89T2C.mp3"],
        ["sharmishta reddy","fatima-lamaallem-fatima-mp3pm_PxU89T2C.mp3"],
        ["jesica reddy","fatima-lamaallem-fatima-mp3pm_PxU89T2C.mp3"],
        ["sanvi reddy","fatima-lamaallem-fatima-mp3pm_PxU89T2C.mp3"],
        ["tanuja reddy","fatima-lamaallem-fatima-mp3pm_PxU89T2C.mp3"],
        ["vanisha reddy","fatima-lamaallem-fatima-mp3pm_PxU89T2C.mp3"], 
        ["yogi reddy","fatima-lamaallem-fatima-mp3pm_PxU89T2C.mp3"]
]);

let input = document.querySelector("#emoji");
let audio = document.querySelector("#audio");
let source = document.querySelector("#source");

input.addEventListener("click", (event) => {
    let indx = Math.floor(Math.random() * (pavangfs.length));
    input.innerHTML = pavangfs[1];
    source.src = map.get(pavangfs[1]);
    audio.load();
    audio.play();
}
);