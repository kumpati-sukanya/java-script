//palindrome
let str1 = "mom";
let rev = str1.split("").reverse().join("")
if(str1==rev){
    console.log(str1," is a Palindrome");
}
else{
    console.log(str1," is Not a Palindrome");
}