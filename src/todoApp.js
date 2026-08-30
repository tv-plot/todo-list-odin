import { ProjectListView } from "./views/project-list-view.js";
import { TodoListView } from "./views/todo-list-view.js";
import { TodoDetailsView } from "./views/todo-details-view.js";
import Todo from "./models/todo-model.js";
import Project from "./models/project-model.js";
import TodoStorage from "./todoStorage.js";

class TodoApp {
  constructor() {
    this.storage = new TodoStorage();
    this.onStateChange = () =>
      this.storage.saveProjects(JSON.stringify(this.projects));

    this.#initProjects();

    this.activeProjectId = this.projects[0].id;
    this.todoDetailsView = new TodoDetailsView();
    const onTodoClickedCb = (todo, onModelChangeCb) =>
      this.todoDetailsView.displayTodoDetails(todo, onModelChangeCb);

    this.todoListView = new TodoListView(
      this.#getActiveProject().todos,
      (todo) => {
        this.#getActiveProject().addTodo(todo);
      },
      (todoId) => {
        this.#getActiveProject().removeTodo(todoId);
        this.todoDetailsView.resetView(todoId);
      },
      onTodoClickedCb,
      this.onStateChange,
    );
    this.projectListView = new ProjectListView(
      this.projects,
      () => this.activeProjectId,
      (project) => {
        this.addProject(project);
      },
      (projectId) => {
        this.activeProjectId = projectId;
        this.todoListView.update(
          this.#getActiveProject().todos,
          (todoId) => {
            this.#getActiveProject().removeTodo(todoId);
          },
          onTodoClickedCb,
        );
        this.todoDetailsView.resetView();
      },
      this.onStateChange,
    );
  }

  addProject(project) {
    this.projects.push(project);
    this.onStateChange();
  }

  getProjects() {
    return this.projects;
  }

  #getActiveProject() {
    return this.projects.find((project) => project.id === this.activeProjectId);
  }

  #initProjects() {
    let projects = [];
    const projectsJson = this.storage.getProjects();
    if (projectsJson != null) {
      try {
        projects = JSON.parse(projectsJson);
      } catch (err) {
        console.error(
          "Failed to parse projects JSON from the local storage",
          err,
        );
      }
    }

    if (projects.length === 0) {
      this.projects = [new Project(null, "Default", [], this.onStateChange)];
    } else {
      this.projects = projects.map((rawProject) => {
        const todos = rawProject.todos.map(
          (todo) =>
            new Todo(
              todo.id,
              todo.title,
              todo.dueDate,
              todo.priority,
              todo.description,
              todo.completed,
              this.onStateChange,
            ),
        );
        return new Project(
          rawProject.id,
          rawProject.name,
          todos,
          this.onStateChange,
        );
      });
    }
  }
}

const app = new TodoApp();
