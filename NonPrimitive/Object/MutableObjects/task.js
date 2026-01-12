let marker = {
    Ink : "black",
    brand : "camlin",
    price : 25
}
console.log(marker);
console.log(marker["price"]);
marker.Ink = "blue";
marker.shape = "cylinder";
delete marker["brand"];
console.log(marker);
