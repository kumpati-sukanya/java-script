let studentData = {
    stuName : "sukanya",
    stuPhno : 827343649,
    YOP : 2025,
    stuEmailId : "kumpatisukanya2003@gmail.com",
    stuCourse : "JAva FULL STACK",
    skills : { 
        programmingLanguages : "java",
        database : 'sql',
        webTechnologies : `'html','css`
    },
    stuEducation :{
        ssc : 8.8,
        inter : 87,
        graduation : 8.44,
        masters : {
            ratio :6.7,
            interviews : 4
        }
    },
    address :{
        doorNo : '5-137',
        village : "gollapalli",
        mandal : 'Nuzvidu',
        district : 'Eluru',
        pincode : 521111
    }
}
console.log(studentData);
console.log(studentData.name);
console.log(studentData.skills.database);
console.log(studentData.stuEducation.masters.interviews);

//-------------------------------------------------------------

let employee = {
    empName : "sukanya",
    empId : 123,
    emoDOB : 'nov-17-2003',
    empSalary : 25000,
    empSkills : ["java" ,"web","Python"],
    empAddress : {
        street : "Brand Factory",
        area : "kphb",
        city : "Hyderabad",
        state :"TS"
    },
    empPunchTime : function demo(){
        console.log("09:23:43");
    }
}
console.log(employee);
console.log(employee.empSkills[2]);
console.log(employee.empPunchTime());;

//--------------------------------------------------------------

let employees = [
    {
        empName : "sukanya",
        empId : 123,
        emoDOB : 'nov-17-2003',
        empSalary : 25000,
        empSkills : ["java" ,"web","Python"],
        empAddress : {
            street : "Brand Factory",
            area : "kphb",
            city : "Hyderabad",
            state :"TS"
        }
    },
    {
        empName : "aruna",
        empId : 123,
        emoDOB : 'nov-17-2003',
        empSalary : 25000,
        empSkills : ["java" ,"web","Python"],
        empAddress : {
            street : "Brand Factory",
            area : "kphb",
            city : "Hyderabad",
            state :"TS"
        }
    },
    {
        empName : "sindura",
        empId : 123,
        emoDOB : 'nov-17-2003',
        empSalary : 25000,
        empSkills : ["java" ,"web","Python"],
        empAddress : {
            street : "Brand Factory",
            area : "kphb",
            city : "Hyderabad",
            state :"TS"
        }
    }
]
console.log(employees);
/*for(let i=0;i<employees.length;i++){
    console.log(employees[i].empName);
}*/
//or
for(let i of employees){
    console.log(i.empName);
}
/*console.log(employees[0].empName);
console.log(employees[1].empName);
console.log(employees[2].empName);*/
console.log(employees[0]);
console.log(employees[0].empSkills[0]);

