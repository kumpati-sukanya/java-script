let arr = [1,2,3,4,5,7];
console.log(arr.map(res=>res-1));
console.log(arr.filter(odd=>odd%2!==0));

let fruits = ['apple','mango','banana'];
console.log(fruits.map(upperCase=>upperCase.toUpperCase()));

let numString = [10,20,30];
console.log(numString.map(numToStr=>numToStr.toString()));

let letters = ["a","b","c"];
console.log(letters.map((val,index)=>val+index));

let array = [10,9,10,4,5,3,4,5,3];
let duplicates = array.filter((value,index)=>array.indexOf(value)==index);
console.log(duplicates);

let minutes = [60,120,150];
console.log(minutes.map(minute=>minute/60));

let companies = ["google","amazon","facebook"];
console.log(companies.map(company=>company+".com"));

let numbers = ["9876543210","87462908312","9874651230"];
console.log(numbers.map(number=>"+91"+number));

let phn = ["9876543210","87462908312","9874651230"];
console.log(phn.map(phone=>"*".repeat(6)+phone.slice(-4)));

let titles = ["hello worlds","javascript rocks","map function"];
console.log(titles.map(title=>title.replace(" ","-")));

let array1 = [0,1,true,false];
console.log(array1.filter(trueVal=>Boolean(trueVal)));
console.log(array1.filter(falseVal=>!Boolean(falseVal)));

let employees = [
    { ename : "aruna", age : 26 , gender : "f"},
    { ename : "sindhura", age : 24 , gender : "f"},
    { ename : "sukanya", age : 22 , gender : "f"},
    { ename : "dwaraka", age : 19 , gender : "f"},
    { ename : "santhosh", age : 15 , gender : "m"}
];
console.log(employees.map(name=>name.ename));
console.log(employees.filter(empAge=>empAge.age<25));
console.log(employees.filter(MGender=>MGender.gender=='m'));
console.log(employees.filter(fGender=>fGender.gender=='f').map(name=>name.ename));

let arr1 = ["hello","moon","sun","code","js"];
console.log(arr1.filter(evenStr=>evenStr.length%2==0).map(rev=>rev.split("").reverse().join("")));


let products=[
    {name:"Marker", count:9, brand:"cello", color:"blue"},
    {name:"Marker", count:6, brand:"Doms", color:"black"},
    {name:"Marker", count:10, brand:"camlin", color:"black"},
    {name:"Marker", count:6, brand:"Doms", color:"red"},
    {name:"Marker", count:5, brand:"camlin", color:"black"},
];
let filterproducts=products.filter(product=>product.brand == "camlin" && product.color == "black");
console.log(filterproducts);
console.log(filterproducts.reduce((acc,val)=>acc+val.count),0);