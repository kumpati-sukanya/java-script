//while loop
var i=0;
while(i<5){
    console.log(i); // 0 1 2 3 4
    i++;
} 
//do-while loop
var val = 1;
do{
    console.log(val); //1
    val++;
} while(val>10);

//for loop
for(var j=1;j<=5;j++){
    console.log(j); // 1 2 3 4 5   
}

var str = "hello";
for(var i = 0 ;i<=str.length;i++)
{
    //console.log(i); // 0 1 2 3 4
    //console.log(str[k]); //h e l l o
    console.log(str.charAt(i));  // h e l l o
}

var arr = [10,20,30,40,50];
for(var i=0;i<=arr.length;i++)
{
    console.log(arr[i]);//10 20 30 40 50
}

//for-in loop it gives index values
for(var i in arr){
    console.log(i);  //0 1 2 3 4
}

//for-of loop it gives values
for(var i of arr){
    console.log(i); // 10 20 30 40 50
}

for(var i in str){
    console.log(i);//0 1 2 3 4
}
for(var i of str){
    console.log(i);//h e l l o
}