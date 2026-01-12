//let api = fetch("https://api.github.com/users").then(res=>res.json()).then(data=>console.log(data)).catch(err=>console.log(err));

//**********************Async Await*********************

let asyncApi = async () =>{
    try{
        let api = await fetch("https://api.github.com/users");
        //let res = await api;
        console.log(api);
        let jsonFormat =await api.json();
        //console.log(jsonFormat);
        //let data = await jsonFormat;
        console.log(jsonFormat);
    }
    catch(err){
        console.log(err);
    }
    finally{
        console.log("**********************");
    }
}
asyncApi();