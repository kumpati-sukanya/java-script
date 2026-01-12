var msg = document.getElementById("msg");
console.log(msg);
msg.textContent = "Have a nice day!!!";
msg.innerHTML = "<u>Have a nice day!!!</u>";

var dateElement = document.getElementById("date");
console.log(dateElement);
var timeElement = document.getElementById("time");
console.log(timeElement);
var date = new Date();
dateElement.innerHTML = `<i>${date.toLocaleDateString()}</i>`;
timeElement.innerHTML = `<i>${date.toLocaleTimeString()}</i>`;

var monElement = document.getElementById("mon");
console.log(monElement);
monElement.innerHTML = `<i>${date.getMonth()+1}</i>`;

var yearElement = document.getElementById("year");
console.log(yearElement);
yearElement.innerHTML = `<i>${date.getFullYear()}</i>`

dateElement.style.color = "white";
dateElement.style.backgroundColor = "blue";

document.body.style.backgroundColor = "yellow";

timeElement.style.cssText = `
            color: darkmagenta;
            background-color: aqua;
            border-radius: 15px;
            padding: 25px 30px
            font-weight: 40px;
            font-family: 'Times New Roman', Times, serif;
            font-style: italic;
            border: 2px black;
        `;
dateElement.className = "demo";
dateElement.id = "item";

