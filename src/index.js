import "./styles.css";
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
};
const allProjects = new allProject();


let defaultProject = allProjects.newProject("Default");
defaultProject.newTodo("Yo", "what", "what", "what");
console.log(defaultProject);


let currentProject = document.getElementById("cur");
currentProject.textContent = "Current Project: " + defaultProject.projectName;


