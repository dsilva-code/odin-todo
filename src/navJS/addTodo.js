
function addTodo (allProjects) {
    const todoDialog = document.getElementById("todo-dialog");
    const todoButton = document.getElementById("addTodo");
    const cancelButton = document.getElementById("cancel-todo-btn")
    const todoForm = document.getElementById("todoForm");

    todoButton.addEventListener("click", () => {
        todoDialog.showModal()
    });

    cancelButton.addEventListener("click", () => {
        todoForm.reset();
        todoDialog.close("cancel");
    })
}

export {addTodo}