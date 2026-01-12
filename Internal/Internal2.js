let container = document.getElementById("container");
var generateImage = function (){
    var imgElement = document.createElement("div");
    container.appendChild(imgElement);
    var imgHeight = Math.floor(Math.random()*70)+30;
    var imgWidth = Math.floor(Math.random()*70)+20;
    let fruits = container.style.background = `url("apple.png"),url("banana.png"),url("fruits.png"),url("sapota.png"),url("strawberry.png")`;
    let arr = ["apple.png","banana.png","fruits.png","sapota.png","strawberry.png"];
    /*let banana =container.style.background = `url("banana.png")`;
    let fruits = container.style.background = `url(""fruits.png"")`;
    let sapota = container.style.background = `url("sapota.png")`;
    let strawberry = container.style.background = `url("strawberry.png")`;*/
    /*let apple = `background-image: url("apple.png")`;
    let banana = `background-image: url("apple.png")`;
    let fruits = `background-image: url("apple.png")`;
    let sapota = `background-image: url("apple.png")`;
    let strawberry = `background-image: url("apple.png")`;*/
    arr.forEach((value,index,orArr) => {
        console.log(value); 
    });
    //console.log(arr.forEach((val,index,orArr)=>val));
    imgElement.style.cssText = `
        width : ${imgHeight}px;
        height : ${imgWidth}px;
        position : absolute;
    `   
}
