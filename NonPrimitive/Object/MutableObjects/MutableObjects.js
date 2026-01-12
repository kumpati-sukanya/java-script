let car = {
    brand : "Mahindra",
    model : "XUV 7oo",
    color : ['white','black','blue'],
    capacity : 7,
    availability : true,
    "Y-O-F" : 2023
}
//retrieve
console.log(car.brand);
//or 
console.log(car["brand"]);
console.log(car["Y-O-F"]);

//delete
delete car.capacity;
//or
delete car["capacity"];
console.log(car);

//update
car.availability = false;
console.log(car);

//add
car.price = "13lakh";
console.log(car);


//MUST KNOW
let obj = {
    x: 10,
    y: 20,
    z: 30,
    x: 90
}
console.log(obj);


//Evaluate an expression as key u must use []
let x = "username";
let demo = {
    x : "sukanya"
}
console.log(demo);//{x:'sukanya'}

let demo1 = {
    [x] : "sukanya"
}
console.log(demo1);//{username:'sukanya'}