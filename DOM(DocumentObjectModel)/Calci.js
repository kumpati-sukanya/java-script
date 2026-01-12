let input = document.querySelector("input");
let emptyFeild = () => input.value = "";

/*let getValue = (e) =>{
    console.log(e);
    console.log(e.target);
    console.log(e.target.innerHTML);
    input.value += e.target.innerHTML;
}*/

let getValue = e => input.value += e.target.innerHTML;
let result = () => input.value = eval(input.value);

