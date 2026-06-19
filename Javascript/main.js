const h1 = document.querySelector("#header");

h1.style.color = "blue";
h1.style.fontSize = "50px";
h1.textContent = "welcome to eschosys Technology training";




const image = document.querySelector("#img");

image.setAttribute("src", "../image folder/albert.jpeg");


function changeBackgroundColor() {
    if (document.body.style.backgroundColor === "white") {
        document.body.style.backgroundColor = "yellow";
    }
    else {
        document.body.style.backgroundColor = "white"
    }
}

const img = document.querySelector("#img");
let imageButton = document.getElementById("imageButton");
imageButton.addEventListener("click", function changeImage() {
    img.setAttribute("src", "../image folder/Dream home offices.jpg");
    img.style.width = "500px";
    if (img.getAttribute("src" === "../image folder/Dream home offices.jpg")) {
        img.setAttribute("src", "../image folder/hero image.PNG");
    }
    else {
        img.setAttribute("src", "../image folder/Dream home offices.jpg");
    }
})





const InputTask = document.getElementById("taskInput");
const addTask = document.getElementById("addTask");
const taskList = document.getElementById("taskList");

const all = document.getElementById("all");
const active = document.getElementById("active");
const completed = document.getElementById("completed");


all.addEventListener("click", () => filterToDo("all"));
active.addEventListener("click", () => filterToDo("active"));
completed.addEventListener("click", () => filterToDo("completed"));

addTask.addEventListener("click", addbtn);

function addbtn() {
    const inputText = InputTask.value.trim()

    if (inputText === "") {
        alert("Please enter a task to continue");
        return;
    }


    const li = document.createElement("li");
    li.textContent = inputText;

    var taskitem = document.createElement("span");
    taskList.appendChild(li);
    InputTask.value = "";

    taskitem.appendChild(li);
    taskitem.classList.add("task-item");
    const donebtn = document.createElement("button");
    donebtn.textContent = "done";

    taskitem.appendChild(donebtn);
    donebtn.addEventListener("click", function () {
        alert("Task completed");
        li.classList.add("done");
    });

    const deletebtn = document.createElement("button");
    deletebtn.textContent = "delete";
    taskitem.appendChild(deletebtn);
    taskList.appendChild(taskitem);
    deletebtn.classList.add("delete");
    deletebtn.addEventListener("click", function () {
        alert("are you sure you want to delete?");
        taskList.removeChild(taskitem);
    });

}
function filterToDo(filter) {
    const todos = taskList.children;
    for (const todo of todos) {
        switch (filter) {
            case "all":
                todo.style.display ='';
                break;
            case "active":
                if (!todo.firstElementChild.classList.contains("done")) {
                    todo.style.display = '';
                }
                else {
                    todo.style.display = "none"
                }
                break;
            case "completed":
                if (todo.firstElementChild.classList.contains("done")) {
                    todo.style.display = '';
                }
                else {
                    todo.style.display ="none";
                }
                 break;
        }
    }
}