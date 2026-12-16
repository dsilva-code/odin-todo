import { editTodo } from "./editTodo";
import { deleteTodo } from "./deleteTodo";
import { saveLocal } from "../storageJS/localStorage";
function todoButtons (allProjects) {
    const htmlList = document.getElementById("todoList");

    htmlList.addEventListener("click", (event) => {
        const todoSelect = event.target.closest(".todoSelect");
        const todoFinished = event.target.closest(".todoFinished");
        const todoID = event.target.parentElement.id; //Get the parent element ID
        

        if(todoSelect) {
            editTodo(allProjects, todoID);
            saveLocal(allProjects);
        }

        if(todoFinished) {
            event.target.parentElement.remove();
            deleteTodo(allProjects, todoID);
            saveLocal(allProjects);
        }
    });
}

export {todoButtons}