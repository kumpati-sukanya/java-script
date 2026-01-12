function multipilcation(){
    var a = prompt("Enter a value");
    var b = prompt("Enter b value");
    alert(`The multiplication of ${a} and ${b} is ${a*b}`);
}

//return statement
function demo(){
    //console.log("Hi");//Hii
    return "hello";
}
console.log(demo);
//console.log(demo());//undefined
var res = demo();
console.log(res);//hello