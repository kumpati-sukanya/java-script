var date = new Date();
var spanTag = document.getElementsByTagName("span");
function getCurrentDate(){
    console.log(date.toLocaleDateString());
    spanTag[0].textContent = date.toLocaleDateString();
}
function getCurrentTime(){
    spanTag[1].textContent = date.toLocaleTimeString();
    console.log(date.toLocaleTimeString());
}

function getOTP(){
    var otp = "";
    for(i=1;i<=4;i++)
    {
        var res = Math.floor(Math.random()*8);
        otp += res;
    }
    console.log(otp);
    spanTag[2].textContent = otp;
    alert(`otp is ${otp}`);
}
