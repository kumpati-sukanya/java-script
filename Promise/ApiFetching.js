let api = fetch('https://api.github.com/users');
console.log(api);

let jsonFormatData = api.then(res=>{
    return res.json();
})
console.log(jsonFormatData);
jsonFormatData.then(data=>{
    console.log(data);
    let imageContainer = document.getElementById("imageContainer");
    data.map(user =>imageContainer.innerHTML += `<img src=${user.avatar_url}>`);
});

//--------------------------------------------------------------------------------------
let productsApi = fetch("https://fakestoreapi.com/products");
console.log(productsApi);

productsApi.then(res=>res.json()).then(products=>{
    console.log(products);
    let maleProductContainer = document.getElementById("maleProductContainer");
    products.filter(product => product.category==="men's clothing" ).map(male => maleProductContainer.innerHTML+=
        `<img src = ${male.image}>`);
});
productsApi.catch(err=>console.log(err));
//-------------------------------------------------------------------------------------------------------------------------

let theadData = ["id","name","username","email","address","geo"];
let theadtr = document.getElementById("theadtr");
let tbody =document.getElementById("tbody");

theadData.map(res=>theadtr.innerHTML += `<th>${res}</th>`);

let tableApi = fetch("https://jsonplaceholder.typicode.com/users");
console.log(tableApi);

tableApi.then(res=>res.json()).then(users=>{
    console.log(users);
    users.slice(0).map(user =>{
        tbody.innerHTML += `<tr>
        <td>${user.id}</td>
        <td>${user.name}</td>
        <td>${user.username}</td>
        <td>${user.email}</td>
        <td>${user.address.street},${user.address.suite},
        <br>
        ${user.address.city},${user.address.zipcode}</td>
        <td>Lat:${user.address.geo.lat},Long:${user.address.geo.lng}</td>
        </tr>`
    })
});
tableApi.catch(err=>console.log(err));
//----------------------------------------------------------------------------------------------------
