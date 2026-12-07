import "./styles.css";
import { myProject } from "./logicJS/project.js";
import { createProject } from "./navJS/createProject.js";
import { viewAllProjects } from "./navJS/viewProjects.js";
import { deleteProject } from "./logicJS/deleteProject.js";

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
const allProjects = new allProject();


let defaultProject = allProjects.newProject("Default");

let currentProject = document.getElementById("cur");
currentProject.textContent = "Current Project: " + defaultProject.projectName;

createProject(allProjects);
viewAllProjects(allProjects);
deleteProject()
