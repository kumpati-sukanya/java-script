console.log("Start");
fds(); // it is possible before declaration because it was hosited
function fds(){
    console.log("Function declaration statement");
}
fds();
//fe(); // it is not possible before declaration because it was not hosited - it will thorw an error fe is not a function
var fe = function (){
    console.log("Function expression was called");
}
fe();
console.log("End");
function sayHi(){                                                                          
    return (() =>0)();
}
console.log(typeof sayHi());
