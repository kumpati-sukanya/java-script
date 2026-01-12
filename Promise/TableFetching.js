let tableApi = fetch("https://jsonplaceholder.typicode.com/users");
console.log(tableApi);

let container = document.getElementById("container");

tableApi.then(res=>res.json()).then(users=>{
    console.log(users);
    users.map(user=>{
        container.innerHTML+=`<div><h3>${user.name}</h3>
        <p>${user.company.name}</p>
        <a href="0">${user.email}</a>
        </div>`
    })
})


