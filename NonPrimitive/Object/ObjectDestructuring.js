let obj = {
    eName : "sukanya",
    eAge : 22,
    eSalary : 20000,
    Edob : "17-11-2003",
    eSkills : ["java","sql","js"],
    eEdu : {
        ssc : 8.8,
        inter : 8.6,
        degree :{
            interviews : 0,
            college : "VNITSW"
        } 
    }
}
let {eName,eSalary,eSkills:[,db],eEdu:{inter},eEdu:{degree:{interviews,college}}} = obj;
console.log(eName,eSalary,db,inter,interviews,college);

let arrOffObj = [{name:"sukanya",age:22},{name:"Aruna",age:28}];
let [,{name}] = arrOffObj;
console.log(name);

4444