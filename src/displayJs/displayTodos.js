
function displayTodo(allProjects) {
    const curProject = document.getElementById("cur").textContent;
    
    const curProjectName = curProject.slice(17);
    
    const todoList = allProjects.getTodoList(curProjectName);
    const htmlList = document.getElementById("todoList");

    htmlList.replaceChildren();

    todoList.forEach(element => {
        const htmlTodo = document.createElement("li");
        htmlTodo.textContent = element.title + " " + element.description + " " + element.dueDate +  " "  + element.priority;

        const todoSelect = document.createElement("button");
        const todoDone = document.createElement("button");
        todoSelect.textContent = "Select";
        todoSelect.classList.add("todoSelect");
        todoDone.textContent = "Finished";
        todoDone.classList.add("todoFinished");
        htmlTodo.id = htmlList.children.length;

        htmlList.appendChild(htmlTodo);
        htmlTodo.appendChild(todoSelect);
        htmlTodo.appendChild(todoDone);
    });

    
}

export {displayTodo}