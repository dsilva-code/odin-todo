import { displayTodo } from "../displayJs/displayTodos";
import { saveLocal } from "../storageJS/localStorage";
function addTodo (allProjects) {
    const todoDialog = document.getElementById("todo-dialog");
    const todoButton = document.getElementById("addTodo");
    const cancelButton = document.getElementById("cancel-todo-btn")
    const todoForm = document.getElementById("todoForm");

    todoButton.addEventListener("click", () => {
        todoDialog.showModal()
    });

    todoForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const currentProject = document.getElementById("cur");
        const currentProjectName = currentProject.textContent.slice(17)
        
        
        const todoTitle = document.getElementById("todo-title");
        const todoDesc = document.getElementById("todo-desc");
        const todoDue = document.getElementById("todo-due");
        const todoPriority = document.getElementById("todo-priority");

        allProjects.addTodo(currentProjectName, todoTitle.value, todoDesc.value, todoDue.value, todoPriority.value);
        displayTodo(allProjects);
        saveLocal(allProjects);
    });

    cancelButton.addEventListener("click", () => {
        todoForm.reset();
        todoDialog.close("cancel");
    })
}

export {addTodo}