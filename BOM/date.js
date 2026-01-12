console.log(Date);//fn()
console.log(Date());//date and time modify❌
console.log(new Date());//date and time modify✔️
console.log(typeof Date());//string
console.log(typeof new Date());//object
var date = new Date();
//3 methods
console.log(date.toLocaleString());//date and time (11/19/2025, 9:37:28 AM)
console.log(date.toLocaleDateString());//date (11/19/2025)
console.log(date.toLocaleTimeString());//time (9:37:28 AM)

console.log(date);
console.log(date.getDay());//3 :- 0-6 
console.log(date.getMonth());//10 :-0-11
console.log(date.getDate());//19 current date
console.log(date.getFullYear());//2025 current year
console.log(date.getHours());//9 :- 0-23
console.log(date.getMinutes());//47 :- 0-59
console.log(date.getSeconds());//14 :- 0-59


var dateModify = new Date(2003,10,17);
console.log(dateModify);

//-----------------------------------------------------------------------------------
let days = ["sun","mon","tue","wed","thur","fri","sat"];    
let months = ["jan","feb","mar","apr","may","june","july","aug","sep","oct","nov","dec"] 
console.log(days[date.getDay()]);
console.log(months[date.getMonth()]);
