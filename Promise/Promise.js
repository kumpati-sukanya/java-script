/*let promise = new Promise((res,rej)=>{});
console.log(promise);*/
//or
let pr = new Promise((resolve,reject)=>{
    resolve("Promise was resolved");
    //reject("Promise was rejected");
});
console.log(pr);    