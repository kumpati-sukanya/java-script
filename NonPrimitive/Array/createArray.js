let homo1 = [true,false];
let homo2 = ['hi','hello'];
let homo3 = [1,2,4,3.3,NaN,Infinity,0,-43,6.888];
/*for(let i=0;i<homo3.length;i++)
{
    console.log(homo3[i]);
}*/
//or
/*for(let arrayvalues of homo3)
{
    console.log(arrayvalues);
}*/
//or 
for(let arrayIndex in homo3)
{
    console.log(arrayIndex);  // it gives index values
}
console.log(homo1[0]);
console.log(homo2[1]);
console.log(homo3.length);
console.log(homo3[7]);
console.log(homo3[homo3.length-1]);

//hetrogenous - store diff values
let hetro1 = ['hi',NaN,undefined,0,null];

//add
console.log(hetro1.length);
hetro1[5] = 'sukanya';
console.log(hetro1);

//update
hetro1[4] = 'kumpati';
console.log(hetro1);
console.log(hetro1.length);

//delete
delete hetro1[2]; //replace actual data into empty
console.log(hetro1); //['hi', NaN, empty, 0, 'kumpati', 'sukanya'] 
console.log(hetro1[2]); //undefined - when we try to access on empty value 


let mustKnow = [1,2];
mustKnow[9] = 'hello';
mustKnow[4] = 'hi';
console.log(mustKnow); // [1, 2, empty × 2, 'hi', empty × 4, 'hello']


let output =[[[[[[[[[[[[[[[[[]]]]]]]]]]]]]]]]];
console.log(output.length);//1

let nestedArray = [1,2,[4,[5,6]],9];
console.log(nestedArray[1]);//2
console.log(nestedArray[2]);//[4,[5,6]]
console.log(nestedArray[2][0]);//4
console.log(nestedArray[2][1]);//[5,6]
console.log(nestedArray[2][1][1]);//6
