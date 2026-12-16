
function deleteTodo(allProjects, todoLoc) {
    const curProject = document.getElementById("cur").textContent;
    const curProjectName = curProject.slice(17);
    const currentList = allProjects.getTodoList(curProjectName);
    currentList.splice(todoLoc, 1);
    
}

export {deleteTodo}