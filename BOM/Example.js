var time = new Date();
var hours = time.getHours();
if(hours>=0 && hours<12)
{
    console.log("Good Morning");
}
else if(hours>=12 && hours<16)
{
    console.log("Good Afternoon");
}
else if(hours>=16 && hours<19)
{
    console.log("Good Evening"); 
}
else if(hours>=19 && hours<24)
{
    console.log("Good Night");
}