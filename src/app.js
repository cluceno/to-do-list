/*



*/

import { Project } from "./project.js";
import { Todo } from "./todo.js";

const projects = [];
const tasks = [];

//Project level functionality 

export function getProjects() {
    return [...projects];
}

export function addProject(name) {
    const newProject = new Project(name);
    projects.push(newProject);
    return newProject;    
}

// helper function to find projects 
function findProject(projectID) {
    return projects.find(project => projectID === project.id);
}

export function renameProject(projectID, newName) {
    const project = findProject(projectID);
    if (!project) return;
    project.rename(newName);
}

export function deleteProject(projectID) {
    const index = projects.findIndex(project => projectID === project.id);
    if (index === -1) return;
    projects.splice(index, 1);
}

export function createTask(projectID, taskData) {
    const project = findProject(projectID);
    if (!project) return;

    const newTask = new Todo(taskData.title, taskData.description, taskData.dueDate, taskData.priority);
    project.addTask(newTask);
    return newTask;
}

// Task level functionality 

export function deleteTask(projectID, taskID) {
    const project = findProject(projectID);
    if (!project) return;
    project.removeTask(taskID);
}

export function toggleTask(projectID, taskID) {
    const project = findProject(projectID);
    if (!project) return;

    const task = project.getTask(taskID);
    if (!task) return;
    task.toggle();
}

export function editTask(projectID, taskID, field, value) {
    const project = findProject(projectID);
    if (!project) return;
    const task = project.getTask(taskID);
    if (!task) return;

    task.update(field, value);
    return task;
}
