export { ProjectListView };

import Project from "../models/project-model.js";
import { ProjectListItem } from "./project-list-item-view.js";

class ProjectListView {
    constructor(projects, getActiveProjectId, onProjectAdded, onProjectSelected, onStateChanged) {
        this.getActiveProjectId = getActiveProjectId;
        this.addProjectInput = document.getElementById("add-project-input");
        this.projectListElement = document.getElementById("project-list");
        this.onStateChanged = onStateChanged;

        this.addProjectInput.addEventListener("keydown", e => {
            if (e.key === 'Enter') {
                if (e.target.value.trim() === '') {
                    return;
                }
                this.addProject(e.target.value, onProjectAdded, onProjectSelected);
                this.addProjectInput.value = "";
            }
        });

        projects.forEach(project => {
            this.#addProjectView(project, onProjectSelected);
        });
        this.#updateActiveProject();
    }

    addProject(name, onAddedCb, onSelectedCb) {
        const projectModel = new Project(null, name, [], this.onStateChanged);
        
        this.#addProjectView(projectModel, onSelectedCb);
        onAddedCb(projectModel);
    }

    #addProjectView(projectModel, onSelectedCb) {
        const newListItem = new ProjectListItem(projectModel.id, projectModel.name);
        newListItem.getView().addEventListener("click", e => {
            onSelectedCb(projectModel.id);
            this.#updateActiveProject();
        });
        this.projectListElement.appendChild(newListItem.getView());
    }

    #updateActiveProject() {
        for (const project of this.projectListElement.children) {
            if (project.id === this.getActiveProjectId()) {
                project.classList.add("project-active");
            } else if (project.classList.contains("project-active")) {
                project.classList.remove("project-active");
            }
        }
    }
}