// this is to validate the form in formm.html
// function validateForm(){
//     let name = document.getElementById("name").value;
//     let email = document.getElementById("email").value;
//     let phone = document.getElementById("phone").value;

//     if(name == "" || email == "" || phone == ""){
//         alert("All the fields are Required!");
//         return false;
//     }

//     alert("Registration Succeful!");
//     return true;
// }

// to add tasks dynamically 
function addTasks(){
    let task = document.getElementById("taskInput").value;

    if(task == ""){
        alert("Please Enter a Task!");
        return;
    }

    let table = document.getElementById("taskTable");

    let row = table.insertRow();
    let cell1 = row.insertCell(0);
    let cell2 = row.insertCell(1);
    let cell3 = row.insertCell(2);

    cell1.innerHTML = task;
    cell2.innerHTML = "Pending"

    cell3.innerHTML = `
    <button onclick="CompleteTask(this)">✅</button>
    <button onclick="DeleteTask(this)">❌</button>
    `;

    document.getElementById("taskInput").value = "";
}

function CompleteTask(button){
    let row = button.parentElement.parentElement; // get  row
    row.cells[1].innerHTML="Completed";
    row.style.background = "lightgreen";
}

function DeleteTask(button){
    let row = button.parentElement.parentElement;
    row.remove();
}

function saveUser(event){
    // prevent our webpage from refreshing
    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;

    if(name == "" || email == "" || phone == ""){
        alert("All the fields are Required!");
        return ;
    }

    // create the object 
    let user = {name : name, email: email, phone : phone };
    //Array JS
    let users = JSON.parse(localStorage.getItem("users")) || []
    // add new user
    users.push(user);
    // save
    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration Successfull!");

    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("phone").value = "";
}

function loadUsers(){
    let users = JSON.parse(localStorage.getItem("users")) || [];
    let table = document.getElementById("adminTable");
    users.forEach(function(user){
        let row = table.insertRow();

        row.insertCell(0).innerHTML = user.name;
        row.insertCell(1).innerHTML = user.email;
        row.insertCell(2).innerHTML = user.phone;
    });
}

if(window.location.pathname.includes("admin.html")){
    window.onload = loadUsers;
}

function toggleDarkMode(){
    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){
        localStorage.setItem("theme", "dark");
    }else{
        localStorage.setItem("theme", "light");
    }
}

window.onload = function(){
    let theme = localStorage.getItem("theme");
    if(theme == "dark"){
        document.body.classList.toggle("dark-mode");
    }
}