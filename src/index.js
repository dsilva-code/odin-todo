import "./styles.css";
import { myProject } from "./logicJS/project.js";
import { createProject } from "./navJS/createProject.js";
import { viewAllProjects } from "./navJS/viewProjects.js";

class allProject {
    constructor() {
        this.allProjects = [];
    }

    newProject(projectName) {
        let p = new myProject(projectName);
        this.allProjects.push(p);
        return p;
    }
};
const allProjects = new allProject();


let defaultProject = allProjects.newProject("Default");
console.log(defaultProject);


let currentProject = document.getElementById("cur");
currentProject.textContent = "Current Project: " + defaultProject.projectName;

createProject(allProjects);
viewAllProjects(allProjects);