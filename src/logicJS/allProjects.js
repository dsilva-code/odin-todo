import { myProject } from "./project.js";



class allProject {
    constructor() {
        this.allProjects = [];
    }

    newProject(projectName) {
        let p = new myProject(projectName);
        this.allProjects.push(p);
        return p;
    }

    removeProject(deletedProject) {
        const byName = this.allProjects.findIndex((project) => project.projectName === deletedProject);
        
        if (byName !== -1) {
            this.allProjects.splice(byName, 1);
        }
    }
};

export {allProject}