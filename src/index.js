import "./styles.css";
import { createProject } from "./navJS/createProject.js";
import { viewAllProjects } from "./navJS/viewProjects.js";
import { allProject } from "./logicJS/allProjects";
import { addTodo } from "./navJS/addTodo.js";
import { displayTodo } from "./displayJs/displayTodos.js";
import { todoButtons } from "./logicJS/todoButtons.js";
import { importLocal } from "./storageJS/importLocal.js";

const allProjects = new allProject();


const defaultProject = allProjects.newProject("Default");

let currentProject = document.getElementById("cur");
currentProject.textContent = "Current Project: " + defaultProject.projectName;

allProjects.importAllProjects(importLocal());
createProject(allProjects);
viewAllProjects(allProjects);
addTodo(allProjects);
displayTodo(allProjects);
todoButtons(allProjects)
