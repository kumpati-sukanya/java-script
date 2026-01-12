let inputKey = (e) => {
    if(e.key == "r" && e.key == "R"){
        document.body.style.backgroundColor = "red";
    }
    else if(e.key === "g" && e.key === "G"){
        document.body.style.backgroundColor = "green";
    }
    else if(e.key === "b" && e.key === "B"){
        document.body.style.backgroundColor = "blue";
    }
}

//------------------------------------------------------------
let msg = document.getElementById("msg");
let msgEvent = (e) =>{
    if(e.key === "Enter"){
        msg.textContent = "welcome " + e.target.value;
    }
}