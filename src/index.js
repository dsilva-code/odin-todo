import "./styles.css";
import { createProject } from "./navJS/createProject.js";
import { viewAllProjects } from "./navJS/viewProjects.js";
import { allProject } from "./logicJS/allProjects";

const allProjects = new allProject();


let defaultProject = allProjects.newProject("Default");

let currentProject = document.getElementById("cur");
currentProject.textContent = "Current Project: " + defaultProject.projectName;

createProject(allProjects);
viewAllProjects(allProjects);



