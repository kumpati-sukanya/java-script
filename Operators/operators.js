console.log(5-1*9);
console.log(0/1);
console.log(1/0);
console.log(typeof Infinity);
var a = 3;
var b = 2;
/* a = a+b;
   a = 3+2;
   a = 5;
*/
console.log(a+=b);
/* a = a*b
   a = 5*2 */
console.log(a*=b);

console.log(8>9<90>10); //false
/* 
   8>9:0
   0<90:1
   1>10:1
*/
console.log(1>2>4>8>9); //false
/*
    1>2:0
    0>4:0
    0>8:0
    0>9:0
 */
console.log(1>2>4>8>9>999); //false
/* 
    1>2:0
    0>4:0
    0>8:0
    0>9:0 
    0>999:0
*/