//1.scope
{
    var x = 10;
    console.log(x);//10
}
console.log(x);//10

{
    let y = 20;
    console.log(y);
}
//console.log(y);//error

{
    const z = 30;
    console.log(z);
}
//console.log(z);//error
//-----------------------------------------------------------------------------------------
//
var ename = "sukanya"; //declaration and initialization
ename = "sukanya k"; //reinitialization
console.log(ename);//sukanya k

let salary = 15000;
salary = 35000;
console.log(salary); //35000

const dob = "17-11-03";
//dob = "17-11-99";//TypeError
console.log(dob);
//-----------------------------------------------------------------------------------------

var a;
console.log(a);//undefined
let b;
console.log(b);//undefined
/*const c; // syntaxError
console.log(c);*/
//------------------------------------------------------------------------------------------

var id = 3948;
var id = 9204;  // var will allow re-declaration
console.log(id);

/*let id = 3948;
let id = 9204;     //error ->let keyword will not allow re-delcaration
console.log(id);*/

/*const id = 3948;
const id = 9204;    //error ->const keyword will not allow re-delcaration
console.log(id);*/
//------------------------------------------------------------------------------------------

//window
var a1 = 10;
let b1 = 20;
const c1 = 30;
console.log(a1);//10
console.log(window.a1);//10
console.log(window.b1);//undefined->if variable is not present in the obj or window it will give undefined
console.log(window.c1);//undefined

let obj = {
    x1 : 10,
    y1 : 20
}
console.log(obj.x1);//10
console.log(obj.z1);//undefined