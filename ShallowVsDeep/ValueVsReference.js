//********************Value vs Reference ***************************/
/* 
    NOTE:- 1.All primitives compares with values
           2.All Non-primitives compares with reference
*/

let a = 10;
let b = 10;
console.log(a==b);//true

let str1 = "hello";
let str2 = "hello";
console.log(str1==str2); //true

let x = undefined;
let y = undefined;
console.log(x==y); //true;

let A = null;
let B = null;
console.log(A==B);//true;

let bool1 = true;
let bool2 = true;
console.log(bool1==bool2);//true

let arr1 = [];
let arr2 = [];
console.log(arr1==arr2); //false
console.log([]+[]);//empty string

let obj1 = {};
let obj2 = {};
console.log(obj1==obj2);//false

//-------------------------------------------------------------------
let obj = {
    x : 10,
    y : 20,
    z : 30
}
console.log(JSON.stringify(obj)); //--->convert js object to json object
                                  //{"x":10,"y":20,"z":30}
let jsonData = JSON.stringify(obj);
console.log(JSON.parse(jsonData)); //--->convert json object to js object
                                   //{x: 10, y: 20, z: 30}
 
                                   