//******************CALL vs APPLY vs BIND********************/
/*
let employee1 = {
    firstName : "Aruna",
    lastName : "prakash",
    printFullName : function (){
        console.log( this.firstName + " " + this.lastName);
    }
}
employee1.printFullName();
let employee2 = {
    firstName : "Sindura",
    lastName : "prakash",
    printFullName : function (){
        console.log( this.firstName + " " + this.lastName);
    }
}
employee2.printFullName();

let employee3 = {
    firstName : "Sukanya",
    lastName : "prakash",
    printFullName : function (){
        console.log( this.firstName + " " + this.lastName);
    }
} 
employee3.printFullName();    
 */
let employee1 = {
    firstName : "Aruna",
    lastName : "prakash"
}
let printFullName = function (age,salary){
        console.log( this.firstName + " " + this.lastName , age , salary);
}

let employee2 = {
    firstName : "Sindura",
    lastName : "prakash"
}
let employee3 = {
    firstName : "Sukanya",
    lastName : "prakash"
}
printFullName.call(employee1,26,25000);
printFullName.apply(employee1,[26,15000]);
let res1 = printFullName.bind(employee1,26,15000);
res1();

printFullName.call(employee2,24,20000);
printFullName.apply(employee2,[24,20000]);
let res2 = printFullName.bind(employee2,24,20000);
res2();

printFullName.call(employee3,22,30000);
printFullName.apply(employee3,[22,30000]);
let res3 = printFullName.bind(employee3,22,30000);
res3();
