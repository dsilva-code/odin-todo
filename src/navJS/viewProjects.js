function viewAllProjects (allProjects) {
    let viewForm = document.getElementById("view-dialog");
    let projectList = document.getElementById("list");
    let viewButton = document.getElementById("viewAll");

    viewButton.addEventListener("click", () => {
        for (const project of allProjects.allProjects) {
            const newProject = document.createElement("li");
            projectList.appendChild(newProject);
            newProject.textContent = project.projectName;
        }
        viewForm.showModal();
    });

    viewForm.addEventListener("close", () => {
        projectList.replaceChildren()
    });


};

export {viewAllProjects};