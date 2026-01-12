let brands = ["zudio","hm","zara","levis","styleunion","addidas","puma"];
let [v1,,v2] = brands;
console.log(v1,v2);

let arr = [10,20,30,[80,90,100,[true,false]],110];
let [,,a1,[,,a2,[,a3]]] = arr;
console.log(a1,a2,a3);
                                   
let date = "25-12-19";
let [year,month,dt] = date.split("-");
console.log(year);
console.log(month);
console.log(dt);

let respone = ["ram","ram@gmail.com","India"];
let [name,email,country] = respone;
console.log(name,email,country);

let dateVal = new Date();
let months = ["Jan","Feb","March","Apr","May","June","July","Aug","Sep","Oct","Nov","Dec"];
let monthName = months[dateVal.getMonth()];
console.log(monthName);

let days = ["Sun","Mon","Tue","Wed","Thur","Fri","Sat"];
let dayName = days[dateVal.getDay()];
console.log(dayName);