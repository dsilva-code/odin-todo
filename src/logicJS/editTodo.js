function editTodo(allProjects) {
    const todoEditDialog = document.getElementById("editTodo-dialog");
    const cancelButton = document.getElementById("edit-cancel-btn");
    const todoEditForm = document.getElementById("editTodoForm");
    
    todoEditDialog.showModal();

    cancelButton.addEventListener("click" , () => {
        todoEditForm.reset();
        todoEditDialog.close("cancel");
    });

    todoEditForm.addEventListener("submit", (event) => {
        event.preventDefault();
    });
}

export {editTodo}