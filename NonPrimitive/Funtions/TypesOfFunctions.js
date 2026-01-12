//1.Anonymous Function

var x = function (){
    console.log("Anonymous Function");
}
x();

//2.Self Invoking Function
  //1.using function delcaration statement
(function (){
    console.log("Self Invoking Function");
})();

  // 2.using function expression
var fe = (function (){
    console.log("Self Invoking Function");
})();

//3.Arrow Function
  //1.when more than one statement
var demo = () => {
  console.log("Arrow function statement 1");
  console.log("Arrow function statement 2");
}
demo();

  //2.when single statement - paranthesis, return keyword and curly braces are not required 
var square = num => num * num;
console.log(square(2));

//when we use curly braces for single statement we must use return keyword
var sq = num =>{
  return num * num;
}
console.log(sq(2));

//4.Higher Order Function and 5.Call Back Function
function a(){
  console.log("a called");
}
a(function b(){
  console.log("b called");
});

function a1(para1,para2){
  console.log(para1);
  para1();
  console.log(para2);
}
a1(function (){
  console.log("b called");
},30);