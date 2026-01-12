//number datatype
var num = 143.2;
console.log(typeof num);
console.log(typeof 0);//Number
console.log(typeof 34);

//String datatype
console.log("Hello this is sukanya");
console.log("I'm a graduate");
console.log(typeof "",typeof '',typeof ``);

//back tick
console.log(`My Hobbies are
1.Sleeping
2.Eating
3.Problem sloving`); //Template string

//String interpolation
var a = 10;
var b = 20;
console.log("The addition of " + a + " and " + b + " is " + (a+b));
console.log("The addition of " , a , " and " , b , " is " , (a+b));
console.log(`The addition of ${a} and ${b} is ${a+b}`);

//boolean datatype
var bool = true;
console.log(bool);
console.log(typeof true,typeof false);

//undefined datatype
var x;
console.log(x);
console.log(typeof x);

//null datatype
var obj = null;
var obj = {}; //{} is same as null keyword
console.log(obj); //null
console.log(typeof obj); //object

//BigInteger Datatype
console.log(2**67);
console.log(23429347839572094358456934709327443857);
console.log(23429347839572094358456934709327443857n); //n represents BigInt

//Symbol Datatype
var fname = "sukanya";
var lname = "sukanya";
console.log(fname == lname); // it compares values

var fname = Symbol("Sukanya");
var lname = Symbol("Sukanya");
console.log(fname == lname); // it compares reference

