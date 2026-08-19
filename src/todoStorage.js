class TodoStorage {
    getProjects() {
        return localStorage.getItem("todo-storage");
    }

    saveProjects(projectsJson) {
        localStorage.setItem("todo-storage", projectsJson);
    }
}

export default TodoStorage;