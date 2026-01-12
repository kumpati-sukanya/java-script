let username = document.getElementById("username");
let password = document.getElementById("password");
let confirmpassword = document.getElementById("confirmpassword");

let enterKey = (e) => {
    //console.log(e);
    //console.log(e.key);
    if(e.key === "@"){
        alert("Special Characters are not allowed");
    }
    if(e.key === "0" && e.key === "1" && e.key === "2" && e.key === "3" &&e.key === "4" &&e.key === "5"
         &&e.key === "6" && e.key === "7" &&e.key === "8" &&e.key === "9" ){
            alert("Numbers are not allowed");
    }
    if(e.key === " "){
        alert("Spaces are not allowed");
    }
}
let passWord = () =>{
    
}
let password1 = () =>{
    if(password != confirmpassword)
        alert();
}

let submit = () => alert("Register SuccessFull")