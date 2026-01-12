let data = {
    name : "sukanya",
    age : 22,
    salary : 30000,
    education : {
        ssc : 8.8,
        inter : 89,
        btech : 80
    }
}
/*
    JS on shallow copy if we update on primitive data it will not effect on copied data
    but if we update on non primitive data it will effect on copied data as well a original data
*/
/*let copy = {...data};
data.salary = 35000; //deep copy
data.education.btech = 82; //shallow copy
console.log("Original data",data);
console.log("copied data",copy);*/

/*
    JSON on deep copy if we update on primitive or non primitive it will not 
    effect on copied data it will effect only on original data
*/
let copy1 = JSON.parse(JSON.stringify(data));
data.salary = 35000; //deep copy
data.education.btech = 82; //depp copy
console.log("Original data",data);
console.log("copied data",copy1);


let rules = {
    name : "sukanya",
    age : undefined,
    details : function(){

    },
    /*exception : Infinity,
    specialNumber : NaN,*/ //---->Infinity and NaN are consider as null
}
console.log(JSON.parse(JSON.stringify(rules)));
