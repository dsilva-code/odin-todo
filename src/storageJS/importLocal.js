function importLocal () {
    const allProjects = JSON.parse(localStorage.getItem("all"));
    if(allProjects) {
        return allProjects.allProjects;
    }
}

export {importLocal}