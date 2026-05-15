
const addTodo = document.querySelector(".todo-button");


addTodo.addEventListener("click", () =>{
    const todoInput = document.querySelector(".todo-input");
    const todoItems = document.querySelector(".todo-items");
    todoItems.innerHTML = `
        <div class="todo-list">
            <p>${todoInput.value}</p>
            <button class="delete-button" onclick="deleteButton(event)" >Delete</button>
        </div>
    ` + todoItems.innerHTML;
    todoInput.value = "";


});


function deleteButton(event) {
    const todo = event.target.parentElement;
    todo.classList.add("fade-out");
    setTimeout(()=>{
        todo.remove();
    }, 400);
} 