function outer(){
    let count = 0;
    return function inner(){
        count++;
        console.log(count);        
    }
}
let res = outer();
res();
res();
res();

/* Note:- 
        outer() returned inner
        count will be distroyed❌
        but still inner remembers count because of closure
        inner forms a closure with count
*/