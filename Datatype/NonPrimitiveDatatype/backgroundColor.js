var container = document.getElementById("container");
function crimson(){
    container.style.backgroundColor = "crimson";
}
function teal(){
    container.style.backgroundColor = "teal";
}
function yellow(){
    container.style.backgroundColor = "yellow";
}
function randomColor(){
    var rValue = Math.floor(Math.random()*256);
    var gValue = Math.floor(Math.random()*256);
    var bValue = Math.floor(Math.random()*256);
    container.style.backgroundColor = `rgb(${rValue},${gValue},${bValue})`;
}