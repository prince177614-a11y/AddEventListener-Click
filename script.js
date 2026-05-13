const btn = document.querySelector("#btn");
const tbody = document.querySelector("#tbody");
const status = document.querySelector("#status");


btn.addEventListener("click", fetchUser);

function fetchUser(){
    status.innerText = "Loading....";
    tbody.innerHTML = "";

    fetch("https://jsonplaceholder.typicode.com/users").then((res) => res.json()).then((data)=> displayUser(data))
}



// function displayUser(users){
//     users.forEach((a)=>{
//         // console.log(a.name, a.username)
//         const li = document.createElement("li");
//         li.innerText = a.phone;

//         list.appendChild(li);
//     })
// }



function displayUser(users){
    users.forEach((a)=>{
        // console.log(a.name, a.username)
        const row = document.createElement("tr");

        row.innerHTML = `
        <td>${a.id}</td>
        <td>${a.name}</td>
        <td>${a.email}</td>
        <td>${a.address.city}</td>
        `

        tbody.appendChild(row);
    })
}