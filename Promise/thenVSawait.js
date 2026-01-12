let pr = new Promise((reslove,rejedct)=>{
    setTimeout(()=>{
        reslove("promise is successfull");
    },5000)
})

async function getResult(){
    let res = await pr;
    console.log(res);
    console.log("***************");
}
getResult();
//----------------------------------------------------

let pr1 = new Promise((reslove,reject)=>{
    setTimeout(()=>{
        reslove("Promise-1 successfull");
    },1000);
})
let pr2 = new Promise((reslove,reject)=>{
    setTimeout(()=>{
        reslove("Promise-1 successfull");
    },3000);
})
async function getResult1() {
    let res1 = await pr1;
    console.log(res1);
    console.log("p-1******************");
    let res2 = await pr2;
    console.log(res2);
    console.log("p-2****************");
}
getResult1();