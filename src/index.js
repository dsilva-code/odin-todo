import "./styles.css";
import { myProject } from "./project.js";

let defaultProject = new myProject("Default") ;

console.log(defaultProject);

let currentProject = document.getElementById("cur");

currentProject.textContent = "Current Project: " + defaultProject.projectName;

