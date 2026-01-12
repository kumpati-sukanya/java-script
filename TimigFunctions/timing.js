/*console.log(setTimeout);
console.log(setInterval);

setTimeout(function (){
    console.log("Hello world");
},2000);

setTimeout (() => console.log("Helloo"),10000);
setInterval (() => confirm("Would u like to continue for this job"),7000);*/

var res = setInterval (() => console.log("💘"),1000);
setTimeout(() => clearInterval(res),9000);