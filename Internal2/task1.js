let usersData = [
    { id:1, name:"Sukanya", username: "suku01", age: 21 },
    { id:2, name:"Rahul", username: "rahul23", age: 24 },
    { id:3, name:"Anita", username: "anita99", age: 22 },
    { id:4, name:"Vikram", username: "vikram_v", age: 26 },
    { id:5, name:"Neha", username: "neha_k", age: 23 }
]

let theadData = ["id","name","username","age"];
let theadtr = document.getElementById("theadtr");
let tbody =document.getElementById("tbody");

theadData.map(res=>theadtr.innerHTML += `<th>${res}</th>`);

usersData.map(user=>tbody.innerHTML += `<tr>
    <td>${user.id}</td>
    <td>${user.name}</td>
    <td>${user.username}</td>
    <td>${user.age}</td>
    </tr>`)