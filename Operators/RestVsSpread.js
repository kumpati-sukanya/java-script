//********************Rest Operator****************************
let arr = [10,20,30,40,50,60,70,80,90,100]
let [,,...rest] = arr;
console.log(rest);

//--------------------------------------------------------

let obj = {
    x : 10,
    y : 20,
    Z : 30,
    a : true,
    b : false
}
let {x,a,...rest1} = obj;
console.log(rest1);

//---------------------------------------------------

function totalSummary(...total){
    console.log(total);
    let res = total.reduce((acc,val)=>acc+val);
    console.log(res);
}
totalSummary(23,45,54,12,56,67,342,56,78,89);

//----------------------------------------------------

let students = ["Sukanya","aruna","sindura","dwaraka","hardik"];
let [leader,...others] = students;
console.log(leader); //sukanya
console.log(others); //{name: 'sukanya', age: 22, email: 'sukanya@gmail.com'}

//-------------------------------------------------------------------

let user = {
    name : "sukanya",
    age : 22,
    email : "sukanya@gmail.com",
    password : "sukanya03"
}
let {password,...public} = user;
console.log(public); //{name: 'sukanya', age: 22, email: 'sukanya@gmail.com'}

//----------------------------------------------------------------------------

let date = new Date();
let days = ["sun","mon","tue","wed","thur","fri","sat"];    
let months = ["jan","feb","mar","apr","may","june","july","aug","sep","oct","nov","dec"] 
console.log(days[date.getDay()]);
console.log(months[date.getMonth()]);

//*********************** Spred Operator ******************************/

let arr1 = [10,20];
let arr2 = [30,40];
let arr3 = [...arr1,...arr2];
console.log(arr3);// [10, 20, 30, 40]

//--------------------------------------------------------------------

let obj1 = {
    x1 : 10,
    y1 : 20,
    z1 : 90
}
let obj2 = {
    x2 : 30,
    y2 : 40,
    z1 : 100
}
let obj3 = {...obj1,...obj2};
console.log(obj3);//{x1: 10, y1: 20, z1: 100, x2: 30, y2: 40}

//------------------------Spread Examples----------------------------------
//1.
let bucket1 = ["apples","banana"];
let bucket2 = ["grapes","mango"];
let mixedBucket = [...bucket1,...bucket2];
console.log(mixedBucket);//['apples', 'banana', 'grapes', 'mango']

//2.
let file1 = ["page1","page2"];
let filecopy = file1;
console.log(filecopy); //['page1', 'page2']

//3.
let oldStudents = ["aruna","sindhura"];
let newStudents = ["sukanya","dwaraka"];
let allStudents = [...oldStudents,...newStudents];
console.log(allStudents);

//4.
let profile = {name : "sukanya" ,city :"hyd"};
let updatedProfile = {...profile,profession:"developer"};
console.log(updatedProfile); //{name: 'sukanya', city: 'hyd', profession: 'developer'}
console.log(profile);//{name: 'sukanya', city: 'hyd'}

