let obj = {
    x: 10,
    y: 20,
    z: 30
}
console.log(Object.keys(obj));//['x','y','z']
console.log(Object.values(obj));//[10,20,30]
console.log(Object.entries(obj));//[['x',10],['y',20],['z',30]]

//freeze() - it will convert object into immutable object 
/*Object.freeze(obj);
obj.x = 90; ❌
obj.newValue = true;❌
delete obj.z;❌
console.log(obj);*/ //{x: 10, y: 20, z: 30}

//seal() -
Object.seal(obj);
obj.x = 40;//✅ update
obj.newValue = true;//❌
delete obj.z;//❌
console.log(obj);//{x: 40, y: 20, z: 30}