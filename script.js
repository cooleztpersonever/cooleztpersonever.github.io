window.alert("This website is not secured.");

const yesbtn = document.querySelector(".yes-button");
const nobtn = document.querySelector(".no-button");
const res1 = document.getElementById("res1");
const web = document.getElementById("web");
const buttons = document.getElementById("program-buttons");
const adpopup = document.querySelector(".ad-popup");
const start = document.querySelector(".start");
const mtext = document.getElementById("mtext");


const textCycle = [
    "STOP",
    "...",
    "...",
    "ts so corny",
    "BRUH",
    "..."
];

const textCycle2 = [
    "Locating...",
    "Location Found!",
    "Get doxxed. I know where you live now.",
    "You live rent free in my mind ;)",
    "Only about to get cornier!",
    "."
];

if (yesbtn){
    yesbtn.addEventListener("click", () => {
    start.style.display = "none";
    adpopup.style.display = "none";
    buttons.style.display = "none";

    web.style.display = "flex";
    res1.style.display = "inline-block";
})
}

if (nobtn){
    nobtn.addEventListener("click", () => {
    window.alert("Error. Please try again.")
})
}


let textIndex = -1;
let textIndex2 = -1;

res1.addEventListener("click", () => {
    // Only proceed if we haven't reached the end
    if (textIndex < textCycle.length - 1) {
        textIndex++;
        res1.textContent = textCycle[textIndex];
        
        textIndex2++;
        web.textContent = textCycle2[textIndex2];
    }
    
    // Check if this was the last one
    if (textIndex === textCycle.length - 1) {
        res1.style.display = "none";
        web.style.display = "none";
        window.location.href = 'page2.html';
    }
})

