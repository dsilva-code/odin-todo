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

    addTodo(projectName, todoTitle, todoDesc, todoDue, todoPriority) {
        const byName = this.allProjects.findIndex((project) => project.projectName === projectName);
        this.allProjects[byName].newTodo(todoTitle, todoDesc, todoDue, todoPriority);
    }

    getTodoList(projectName) {
        const byName = this.allProjects.findIndex((project) => project.projectName === projectName);
        return this.allProjects[byName].todoList;
    };

    importAllProjects(localAllProjects) {
        if (localAllProjects && localAllProjects[0]) {
            if(localAllProjects[0].projectName === "Default") {
                for (const element of localAllProjects[0].todoList ) {
                    this.allProjects[0].newTodo(element.title, element.description, element.dueDate, element.priority);
                };
            }

            if (localAllProjects.length > 1) {
                for (let i = 1; i < localAllProjects.length; i++) {
                    console.log(localAllProjects[i]);
                    this.newProject(localAllProjects[i].projectName);
                    for (const element of localAllProjects[i].todoList) {
                        this.allProjects[i].newTodo(element.title, element.description, element.dueDate, element.priority);
                    }
                }
            }
        }
    };
};

export {allProject}