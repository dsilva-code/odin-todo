
function displayTodo(allProjects) {
    const curProject = document.getElementById("cur").textContent;
    
    const curProjectName = curProject.slice(17);
    
    const todoList = allProjects.getTodoList(curProjectName);
    const htmlList = document.getElementById("todoList");

    htmlList.replaceChildren();

    todoList.forEach(element => {
        const htmlTodo = document.createElement("li");
        htmlTodo.textContent = element.title + " " + element.description + " " + element.dueDate +  " "  + element.priority;
        htmlList.appendChild(htmlTodo);
        
    });
}

export {displayTodo}