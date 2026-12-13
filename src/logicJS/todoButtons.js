import { editTodo } from "./editTodo";
function todoButtons (allProjects) {
    const htmlList = document.getElementById("todoList");

    htmlList.addEventListener("click", (event) => {
        const todoSelect = event.target.closest(".todoSelect");
        const todoFinished = event.target.closest(".todoFinished");

        if(todoSelect) {
            console.log("test");
            editTodo(allProjects);
        }

        if(todoFinished) {
            console.log("test");
        }
    });
}

export {todoButtons}