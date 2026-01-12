"use strict"
console.log(this); //window object

function x(){
    console.log(this); //undefined
}
x()

let obj = {
    x :  10,
    y : 20,
    access : function (){
        console.log(this); //obj -->current object reference
        console.log(this.x); //10 
        console.log(this.y); //20 
    }
}
console.log(obj);
obj.access();