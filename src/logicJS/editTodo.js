import { displayTodo } from "../displayJs/displayTodos";


function editTodo(allProjects, todoLoc) {
    const todoEditDialog = document.getElementById("editTodo-dialog");
    const cancelButton = document.getElementById("edit-cancel-btn");
    const todoEditForm = document.getElementById("editTodoForm");
    
    const curProject = document.getElementById("cur").textContent;
    const curProjectName = curProject.slice(17);
    
    const currentList = allProjects.getTodoList(curProjectName);

    const todoTitle = document.getElementById("edit-title");
    const todoDesc = document.getElementById("edit-desc");
    const todoDue = document.getElementById("edit-due");
    const todoPriority = document.getElementById("edit-priority");

    todoTitle.value = currentList[todoLoc].title;
    todoDesc.value = currentList[todoLoc].description;
    todoDue.value = currentList[todoLoc].dueDate;
    todoPriority.value = currentList[todoLoc].priority;

    todoEditDialog.showModal(); 

    cancelButton.addEventListener("click" , () => {
        todoEditForm.reset();
        todoEditDialog.close("cancel");
    });

    todoEditForm.addEventListener("submit", (event) => {
        event.preventDefault();
        currentList[todoLoc].title = todoTitle.value;
        currentList[todoLoc].description = todoDesc.value;
        currentList[todoLoc].dueDate = todoDue.value;
        currentList[todoLoc].priority = todoPriority.value;
        displayTodo(allProjects);
    });
}

export {editTodo}