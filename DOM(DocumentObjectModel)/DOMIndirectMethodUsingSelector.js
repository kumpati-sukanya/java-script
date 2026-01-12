//Syntax:- querySelector(className,id,tagName)
var tagElementH2 = document.getElementById("item");
tagElementH2.innerHTML = "Query Selector All";
tagElementH2.style.cssText = `
            color: green;
            background-color: pink;
            border-radius: 15px;
            padding: 25px 30px
            font-weight: 40px;
            display: flex;
            justify-content: center;
            align-items: center;
            font-family: 'Times New Roman', Times, serif;
            font-style: italic;
            border: 2px black;
        `;
console.log(document.querySelector("#item"));
console.log(document.querySelector(".demo"));
//console.log(document.querySelector("h1"));
console.log(document.querySelectorAll("#item"));