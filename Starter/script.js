"use strict";

let stickers = [
    "Lew",
    "Panda",
    "Delfin",
    "Tygrys",
    "Żółw",
    "Zebra",
    "Ośmiornica",
    "Lampart",
    "Kameleon",
    "Gekon",
    "Orzeł",
    "Jastrząb"
]

console.log(stickers[0]);
console.log(stickers.length);

function drawSticker(){
    let index = Math.floor(Math.random() * stickers.length);
    return stickers[index];
}

function drawRank(){
    let roll = Math.random()
    if (roll < 0.05) return "Legendarna";
    if (roll < 0.2) return "Epicka";
    if (roll < 0.4) return "SuperRzadka";
    if (roll < 0.1) return "Mityczna";
    return "Rzadka";
}

let counter = 0;
let table = document.getElementById("album");

function addToAlbum(){
    let sticker = drawSticker();
    let rank = drawRank();
    counter = counter +1;
    let row = table.insertRow();
    row.insertCell().textContent = counter;
    row.insertCell().textContent = sticker;
    row.insertCell().textContent = rank;
    row.classList.add(rank);
}

let btn = document.getElementById("draw-btn");
btn.addEventListener("click", addToAlbum);