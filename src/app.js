
import { Project } from "./project.js";
import { Todo } from "./todo.js";
import { save, load } from "./storage.js";

const projects = [];

// Load from storage first 

export function init() {
    const savedProjects = load();
    if (savedProjects === null) {
        const newProject = new Project("Default");
        projects.push(newProject);
    } else {
        savedProjects.forEach(savedProject => {
            const project = new Project(savedProject.name, savedProject.id);

            savedProject.tasks.forEach(savedTask => {
                const task = new Todo(savedTask.title, savedTask.description, savedTask.dueDate, savedTask.priority, savedTask.id, savedTask.completed);
                project.addTask(task);
            });
            projects.push(project);
        });
    } 
}

// Helper function to make sure there are no duplicates 

function checkDuplicate(name) {
    return projects.some(project => project.name === name);
}

//Project level functionality 

export function getProjects() {
    return [...projects];
}

export function addProject(name) {
    const nameCleaned = name.trim();
    if (checkDuplicate(nameCleaned)) return;

    const newProject = new Project(nameCleaned);
    projects.push(newProject);
    save(projects);
    return newProject;    
}

// helper function to find projects 
function findProject(projectID) {
    return projects.find(project => projectID === project.id);
}

export function renameProject(projectID, newName) {    
    const newNameClean = newName.trim()
    

    const project = findProject(projectID);
    if (!project) return;

    if (project.name === newNameClean) return project; 
    if (checkDuplicate(newNameClean)) return;

    project.rename(newNameClean);
    save(projects);
    return project; 
}

export function deleteProject(projectID) {
    const index = projects.findIndex(project => projectID === project.id);
    if (index === -1) return;
    projects.splice(index, 1);
    save(projects);
}

export function createTask(projectID, taskData) {
    const project = findProject(projectID);
    if (!project) return;

    const newTask = new Todo(taskData.title, taskData.description, taskData.dueDate, taskData.priority);
    project.addTask(newTask);
    save(projects);
    return newTask;
}

// Task level functionality 

export function deleteTask(projectID, taskID) {
    const project = findProject(projectID);
    if (!project) return;
    project.removeTask(taskID);
    save(projects);
}

export function toggleTask(projectID, taskID) {
    const project = findProject(projectID);
    if (!project) return;

    const task = project.getTask(taskID);
    if (!task) return;
    task.toggle();
    save(projects);
}

export function editTask(projectID, taskID, field, value) {
    const project = findProject(projectID);
    if (!project) return;
    const task = project.getTask(taskID);
    if (!task) return;

    task.update(field, value);
    save(projects);
    return task;
}
