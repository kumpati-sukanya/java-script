let x = 10;

let arr = [10,20,30,40,50];
function demo(){
    console.log("demo called");
}

/* 2 ways to export 
    but local variables can not be exported 
*/
//export default x;  //-->1.if one reference is present in file we use default export

export {x,arr,demo};//-->2.if more than one reference we use named export