//Nested Function:-Function inside the function
function demo()
{
    console.log("Demo called");

    function fun()
    {
        console.log("fun called");
        
        function sub()
        {
            console.log("sub called")
        }
        sub();
    }
    fun();
}
demo();

//Arrow Function
let demo = () => {
    console.log("demo called");
    
    let fun = () => {
        console.log("fun called");
        
        let sub = () => {
            console.log("sub called");
        }
        sub();
    }
    fun();
}
demo();

//Example:-
console.log("GEC");
console.log("stop");


function parent()
{
    var a = 10;
    function child()
    {
        console.log(a);  // 10   
    }
    child();
}
parent();


function outer()
{
    let a = 100;
    function inner()
    {
        function sub()
        {
            console.log(a);//100           
        }
        sub();
    }
    inner();
    console.log(a);//100  
}
outer();