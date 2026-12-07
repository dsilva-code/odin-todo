function viewAllProjects (allProjects) {
    let viewForm = document.getElementById("view-dialog");
    let projectList = document.getElementById("list");
    let viewButton = document.getElementById("viewAll");

    viewButton.addEventListener("click", () => {
        for (const project of allProjects.allProjects) {

            const newProject = document.createElement("li");
            newProject.textContent = project.projectName;
            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.classList.add("delete");
            projectList.appendChild(newProject);
            newProject.appendChild(deleteButton);
        }

        viewForm.showModal();
    });

    viewForm.addEventListener("close", () => {
        projectList.replaceChildren()
    });


};

export {viewAllProjects};