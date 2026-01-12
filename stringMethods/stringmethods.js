var str = "Hello world";
console.log(str.length);//11
console.log(str.toUpperCase());//HELLO WORLD
console.log(str.toLowerCase());//hello world
console.log(str.charAt(0));//H
console.log(str.charAt(str.length-1));//d
console.log(str.charCodeAt(0));//72

var str1 = "hello";
console.log(str1.split());//["hello"]
console.log(str1.split(""));//['H', 'e', 'l', 'l', 'o']
console.log(str1.split(" "));//['Hello']
console.log(str1.split(" ").length);//1

var msg = "he is an actor in television he proves gravity is not all exisited in his films";
console.log(msg.replace("he" , "balayya"));
console.log(msg.replaceAll("he" , "balayya"));

var fruit = "applemangokiwi";
console.log(fruit.toUpperCase());//APPLEMANGOKIWI
console.log(fruit.split());//['applemangokiwi']
console.log(fruit.split(""));// ['a', 'p', 'p', 'l', 'e', 'm', 'a', 'n', 'g', 'o', 'k', 'i', 'w', 'i']
console.log(("apple mango kiwi".split(" ")));//['apple', 'mango', 'kiwi']
console.log(("apple,mango,kiwi".split(",")));//['apple', 'mango', 'kiwi']
console.log(("apple/mango/kiwi".split("/")));//['apple', 'mango', 'kiwi']

console.log("apple".includes('a'));//true
console.log("apple".includes('A'));//false

console.log("hello".indexOf('h'));//0
console.log("hello".indexOf('k'));//-1  if there is no character it gives -1 as an output
console.log("helloh".indexOf('h'));//0
console.log("helloh".lastIndexOf('h'));//5
console.log("helhloh".indexOf('h',2));//3


//syntax:- slice(firstIndex,lastIndex)
console.log("Jspiders".split("")); // this is for knowing the index values for every character present in the given string
console.log("Jspiders".slice());//Jspiders
console.log("Jspiders".slice(0,4));//Jspi
console.log("Jspiders".slice(9,0));//if firstIndex is greater than secondIndex it gives emplty string
console.log("Jspiders".slice(0));//if we didn't consider last index it gives whole string as an output
console.log("Jspiders".slice(5));//it gives the string from specified to the last (output:-ers)
console.log("Jspiders".slice(-1));//s
console.log("Jspiders".slice(-4));//ders
console.log("Jspiders".slice(-4,-2));//de
console.log("Jspiders".slice(-2,-4));//empty string
console.log("Jspiders".slice(2,-8));//empty string
console.log("Jspiders".slice(4,-1));//der
console.log("Jspiders".slice(-8,2));//Js

//substring(firstIndex,lastIndex)
console.log("honey".substring());//honey
console.log("honey".substring(0,3));//hon
console.log("honey".substring(3,0));//hon:-if firstIndex is greater than secondIndex it will swap firstIndex as secondIndex & viceversa
console.log("honey".substring(-4,-1));// negative values are not supported and it gives empty string

//substr(firstIndex,length)-depricated tag
console.log("apple".substr(0));//apple - if we didn't specify the length it will give the string from given index to the last
console.log("apple".substr(0,2));//ap
console.log("Jspiders".substr(2,4));//pide
console.log("Jspiders".substr(-1,4));//s
console.log("Jspiders".substr(-4,2));//de

console.log(" hello world ".trim());//hello world
console.log(" hello world ".trimEnd());// hello world
console.log(" hello world ".trimStart());//hello world

console.log("s".padEnd(3,"ukanya"));//suk
console.log("9".padStart(10,"*"));//*********9

console.log("*".repeat(10));

var data = "javascript";
console.log(data.at(0));//j - same as charAt() but supports -ve values
console.log(data.at(-1));//t
console.log(data.charAt(0));//j
console.log(data.charAt(data.length-1));//t


var fname = "kumpati ";
var lname = "sukanya";
console.log(fname.concat(lname));//kumpati sukanya
