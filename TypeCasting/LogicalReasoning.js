console.log(!NaN);//true
console.log(!undefined);//true
console.log(!77);//false
console.log(!"hello");//false


/* AND Operator (&&)
   lhs -> false //lhs
   lhs ->true //rhs
*/
console.log(0 && false); //0
console.log(9 && 8);//8
console.log(null && 9); //null
console.log(""&& undefined);//""
console.log(undefined && true);//undefined
console.log(NaN && 7);//NaN
console.log(false && 7);//false
console.log(0&&6&&6&&"t"&&true&&null);//0


/* OR Operator (||)
   lhs -> true //lhs
   lhs -> false //rhs
*/
console.log(0 || true); //true
console.log(9 || 8);//9
console.log(null || 9); //9
console.log("" || undefined);//undefined
console.log(undefined || true);//true
console.log(NaN || 7);//7
console.log(true || 7);//ture
console.log(0&&6&&6&&"t"&&true&&null);//0
console.log(5 && 7 || 9 || 6); //7
console.log(7 || 8 && null); //7
/*  
    8 && null -> null
    7 || null -> 7
 */