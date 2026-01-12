let images = ["https://images.unsplash.com/photo-1766995920188-d26198a4e22e?q=80&w=780&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://images.unsplash.com/photo-1767153434535-89b4a3db366d?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://plus.unsplash.com/premium_photo-1671288795359-5a505b9c6663?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"]
let img = document.getElementById("img");
let index = 0;
let prevBtn = document.getElementById("prev");
let nextbtn = document.getElementById("next");
prevBtn.disabled = index==0;
//nextbtn.disabled = index==2;
//nextbtn.disabled = images.length-1;
/*function next() {
    if(index<images.length-1){
        index++;
        img.src = images[index];
    }
    btnDisabled();
}*/
function prev() {
    if(index>0){
        index--;
        img.src = images[index];
    }
    btnDisabled();
}

function btnDisabled() {
    prevBtn.disabled = index===0;
    nextbtn.disabled = index===images.length-1;
}
setInterval(() => {
    /*if(index<images.length-1){
        index++;
    }
    else{
        index=0;
    }*/
    (index < images.length-1) ? index++ : index=0;
    img.src = images[index];
},2000);