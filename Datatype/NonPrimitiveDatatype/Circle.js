var container = document.getElementById("container");
var generateCircle = function (){
    var circleElement = document.createElement("div");
    container.appendChild(circleElement);
    var circleSize = Math.floor(Math.random()*70)+30;
    /*circleElement.style.width = `${circleSize}px`;
    circleElement.style.height = `${circleSize}px`;
    circleElement.style.borderRadius = "50%";
    circleElement.style.position = "absolute";*/
    var rValue = Math.floor(Math.random()*256);
    var gValue = Math.floor(Math.random()*256);
    var bValue = Math.floor(Math.random()*256);
    /*circleElement.style.backgroundColor = `rgb(${rValue},${gValue},${bValue})`;
    circleElement.style.top = Math.random() * 60 + "%";
    circleElement.style.left = Math.random() * 80 + "%";*/

    circleElement.style.cssText = `
        width : ${circleSize}px;
        height : ${circleSize}px;
        border-radius : 50%; 
        position : absolute;
        background-color: rgb(${rValue},${gValue},${bValue});
        top : ${Math.random() * 60 + "%"};
        left : ${Math.random() * 80 + "%"}
    `
}  
