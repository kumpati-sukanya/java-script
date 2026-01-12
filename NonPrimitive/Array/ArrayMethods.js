let arr = [10,20]
arr.pop();  //removes the value from the last index
console.log(arr); //[10]
arr.push(true); //add the value to the last index
console.log(arr); //[10,true]
arr.shift();//removes the value from the first index
console.log(arr);//[true]
arr.unshift(false);//add the value from the first index
console.log(arr);//[false,true]
console.log(arr.at(0));//false
console.log(arr.at(-1));//true
console.log(arr.at(-2));//false
arr.reverse();
console.log(arr);//[true,false]
//convert array to string type toString() or join()
console.log(arr.toString());//true,false
console.log(arr.join(""));//truefalse
console.log(arr.join("*"));//true*false
let arr1 = [10,20]
let arr2 = [30,40]
console.log(arr1.concat(arr2));// [10, 20, 30, 40]   


let arr3 = [1,2,true,undefined,-23,4.56];                                                                                                                                                                                              
console.log(arr3.slice(1,5)); 

let mutable = [10,20,30];
//let addItems = mutable.splice(0,0,true,false);
//console.log(mutable);
//let addItems1 = mutable.splice(2,0,true,false);
//console.log(mutable);
let reaplce = mutable.splice(0,1,"hello");
console.log(mutable);
