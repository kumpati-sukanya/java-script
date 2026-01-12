let arr = [10,20,30,40,50]
//------------------------------------------------------------------------
//foEach()
//Syntax:-
/*
    ArrayName.forEach( function (storedResultVariable,index,OrrArray) {})
    or
    ArrayName.forEach((storedResultVariable,index,OrrArray) =>{ })
        **forEach() will return undefined** 
*/
arr.forEach((value,index,orArr) => {
    console.log(value); 
    //console.log(index);
    //console.log(orArr);
});
console.log(arr.forEach((val,index,orArr)=>val)); //undefined
//------------------------------------------------------------------------
//map()
//Syntax:-
/*
    ArrayName.map( function (storedResultVariable,index,OrrArray) {})
    or
    ArrayName.map((storedResultVariable,index,OrrArray) =>{ })
        **map() will return new Array** 
*/
arr.map((value,index,orArr) =>{
    console.log(value);
    //console.log(index);
    //console.log(orArr);
})
console.log(arr.map((val,index,orArr)=>val*2));
//-------------------------------------------------------------------------
//filter()
//Syntax:-
/*
    ArrayName.filter( function (storedResultVariable,index,OrrArray) {})
    or
    ArrayName.filter((storedResultVariable,index,OrrArray) =>{ })
        **forEach() will return new Array based on given condition** 
*/
console.log(arr.filter(val => val >= 30));
//---------------------------------------------------------------------------
//reduce()
/* Syntax:-
        arrayName.reduce((acc,val,ValIndex,orArr)=>{})
*/
let reduceArr = [10,20,80,90,100];
reduceArr.reduce((acc,val,valIndex,orArr)=>{
    //console.log(acc);
    //console.log(val);
    //console.log(valIndex);
    console.log(orArr);
});
console.log(reduceArr.reduce((acc,val,valIndex,orArr)=>{
    return acc+val;
}));
//---------------------------------------------------------------------------
//sort()
/* Syntax :-
        
*/
let sortArr = [10,20,80,90,100,11,15,13]
console.log(sortArr.sort());
//ascending Order
console.log(sortArr.sort((a,b)=>a-b));
//descending Order
console.log(sortArr.sort((a,b)=>b-a));
