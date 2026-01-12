var res = "Good Morning";
function demo(a,b){
    console.log(res);//good morning
    var c = a+b;
    console.log(c);//5
}
demo(2,3);
console.log(res);
console.log(c);//error because c is declared inside the function so it has a local scope

var x = 10;
let y = 20;
const z = 30;
function scope(num1,num2){
    console.log(x,y,z);//10 20 30
    console.log(num1);//5
    console.log(num2);//2
    var st = "hello";
    console.log(st);//hello
}
console.log(x,y,z);//10 20 30
scope(5,2);
console.log(num1);//error
console.log(num2);//error
console.log(st);//error