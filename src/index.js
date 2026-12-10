import "./styles.css";
import { Todo } from "./todo.js";
import { Project } from "./project.js";

let item = new Todo("title", "test", "12/4", "normal");

let project = new Project("test project");

project.addTask(item);

console.log(project);

project.removeTask(item.id);

console.log(project);