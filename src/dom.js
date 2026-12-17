import { getProjects } from "./app.js";

const projectList = document.querySelector(".projects"); 

export function renderProjects() {
    projectList.replaceChildren(); // clear list on render 

    const projects = getProjects();

    for (const project of projects) {
        const li = document.createElement("li");
        li.textContent = project.name;
        li.dataset.id = project.id;

        projectList.appendChild(li);
    }
}