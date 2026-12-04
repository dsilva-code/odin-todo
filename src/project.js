import { myTodo } from "./todo.js";

class myProject {
    constructor() {
        this.todoList = [];
    }

    newTodo(title, description, dueDate, priority) {
        let t = new myTodo(title, description, dueDate, priority);
        this.todoList.push(t);
        return t;
    }

}

export {myProject};