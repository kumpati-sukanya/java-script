let clicks = () => document.body.style.backgroundColor = "hotpink";

let mOver = () => document.body.style.backgroundColor = "blue";

let mLeave = () => document.body.style.backgroundColor = "yellow";

let keyEvent = (e) => console.log(e.key);

let enterKey = (e) => {
    console.log(e);
    console.log(e.key);
    if(e.key === "Enter"){
        alert();
    }
}
