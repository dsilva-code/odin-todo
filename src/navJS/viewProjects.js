import { displayTodo } from "../displayJs/displayTodos";
import { saveLocal } from "../storageJS/localStorage";
function viewAllProjects (allProjects) {
    const viewForm = document.getElementById("view-dialog");
    const projectList = document.getElementById("list");
    const viewButton = document.getElementById("viewAll");
    
    viewButton.addEventListener("click", () => {
        for (const project of allProjects.allProjects) {

            const newProject = document.createElement("li");
            newProject.textContent = project.projectName;

            const selectButton = document.createElement("button")
            selectButton.textContent = "Select";
            selectButton.classList.add("select");

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.classList.add("delete");

            projectList.appendChild(newProject);
            newProject.appendChild(selectButton);
            newProject.appendChild(deleteButton);
            
        }

        viewForm.showModal();
    });

    projectList.addEventListener("click", (event) => {
        const deleteBtn = event.target.closest(".delete");

        if(deleteBtn) {
            const deleteProject = event.target.parentElement.textContent;
            const deleteProjectName = deleteProject.slice(0, deleteProject.length - 12);

            allProjects.removeProject(deleteProjectName); //Uses the function to successfully remove the project from the list
            deleteBtn.parentElement.remove();
            saveLocal(allProjects);
        }

        const selectBtn = event.target.closest(".select");

        if(selectBtn) {
            const curProject = event.target.parentElement.textContent;
            const curProjectName = curProject.slice(0, curProject.length - 12);
            
            let currentProject = document.getElementById("cur");
            currentProject.textContent = "Current Project: " + curProjectName;
            displayTodo(allProjects);
            
        }

    });

    viewForm.addEventListener("close", () => {
        projectList.replaceChildren()
    });

};

export {viewAllProjects};