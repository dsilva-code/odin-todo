function createProject(allProjects) {
    const createButton = document.getElementById("createProject");
    const projectDialog = document.getElementById("project-dialog")
    const form = document.getElementById("createForm");
    const newProjectName = document.getElementById("project-input");
    const cancelButton = document.getElementById("cancel-btn");

    createButton.addEventListener("click", () => {
        projectDialog.showModal();
    });

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        let newProject = allProjects.newProject(newProjectName.value);
    });

    cancelButton.addEventListener("click", () => {
        form.reset();
        projectDialog.close("cancel");
    })
}

export {createProject}