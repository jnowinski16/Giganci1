"use strict"

const btn = document.getElementById("run-btn");
const container = document.getElementById("game-container");

const scoreDisplay = document.getElementById("score");

function moveButton(){
    const maxX = container.clientWidth - btn.offsetWidth;
    const maxY = container.clientHeight - btn.offsetHeight;
    const newY = Math.floor(Math.random()* maxY);
    const newX = Math.floor(Math.random()* maxX);
    btn.style.left = newX + "px";
    btn.style.top = newY + "px";
}

btn.addEventListener("mouseover", moveButton);