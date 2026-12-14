import { editTodo } from "./editTodo";
function todoButtons (allProjects) {
    const htmlList = document.getElementById("todoList");

    htmlList.addEventListener("click", (event) => {
        const todoSelect = event.target.closest(".todoSelect");
        const todoFinished = event.target.closest(".todoFinished");
        const todoID = event.target.parentElement.id; //Get the parent element ID
        

        if(todoSelect) {
            
            editTodo(allProjects);
        }

        if(todoFinished) {
            console.log("test");
        }
    });
}

export {todoButtons}