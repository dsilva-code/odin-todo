
function displayTodo(allProjects) {
    const todoList = allProjects.getTodoList("Default");
    const htmlList = document.getElementById("todoList");

    htmlList.replaceChildren();

    todoList.forEach(element => {
        const htmlTodo = document.createElement("li");
        htmlTodo.textContent = element.title + " " + element.description + " " + element.dueDate +  " "  + element.priority;
        htmlList.appendChild(htmlTodo);
        console.log(element);
    });
}

export {displayTodo}