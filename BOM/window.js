console.log(typeof window); //object
console.log(window); //
console.log(window.print);
console.log(print);
//print()
console.log(prompt); //prompt return type is string even it is number
/*var ename = prompt("Enter your name");
console.log(ename);
console.log(typeof ename);*/

/*var a = prompt("Enter a value");
var b = prompt("Enter b value");
console.log(`The add of ${a} and ${b} is ${a+b}`);*/

//confirm method returns boolean
console.log(confirm);
var res = confirm("Do you want to allow location");
console.log(res);

alert("Your Transaction was successful");