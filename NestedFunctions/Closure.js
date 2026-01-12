//closure function:- inner function try to access the variables of outer function that outer funtion will form closure
console.log("start");

/*function outer(){
    var a = 10;
    function inner(){
        console.log(a);
    }
    inner();
}
outer();*/

/*function outer(){
    var a = 10;
    function inner(){
        function sub(){
            console.log(a);//10           
        }
        sub();
    }
    inner();
}
outer();*/

/*function outer(){
    function inner(){
        var a = 10;
        function sub(){
            console.log(a);//10           
        }
        sub();
    }
    inner();
}
outer();

function outer(){
    function inner(){
        function sub(){
            var a = 10;
            console.log(a);//10           
        }
        sub();
    }
    inner();
}
outer();

function outer(){
    var x = 100;
    function inner(){
        var a = 10;
        console.log(x);//100
        function sub(){
            console.log(a);//10      
            console.log(x);//100
        }
        sub();
    }
    inner();
}
outer();*/

//---------------------------------------------------------------------------xxxxxxxx

/*function outer(){
    function inner()
    {

    }
}
console.log(outer);//whole function
console.log(outer());//undefined */


/*function outer()
{
    return function inner(){

    }
}
console.log(outer);//whole function
console.log(outer());//complete inner function*/


function outer(){
    return function inner(){
        console.log("Hiii");        
    }
}
console.log(outer);//whole function
console.log(outer());//complete inner function
outer()();//Hiii
//or
let res = outer()
console.log(res);//complete inner function
res();//Hiii
