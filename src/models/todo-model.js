class Todo {
    constructor(id, title, dueDate, priority, description, completed, onStateChanged) {
        this.id = id == null ? crypto.randomUUID() : id;
        this.title = title;
        this.dueDate = dueDate;
        this.priority = priority;
        this.description = description ?? "";
        this.completed = typeof completed == "boolean" ? completed : false;
        this.onStateChanged = onStateChanged;
    }

    toggleCompleted() {
        this.completed = !this.completed;
        this.onStateChanged();
    }

    updateModel(change) {
        if (typeof change === "object") {
            if (change["title"] != null) {
                this.title = change["title"];
                this.onStateChanged();
            }
            if (change["dueDate"] != null) {
                this.dueDate = change["dueDate"];
                this.onStateChanged();
            }
            if (change["priority"] != null) {
                this.priority = change["priority"];
                this.onStateChanged();
            }
            if (change["description"] != null) {
                this.description = change["description"];
                this.onStateChanged();
            }
        }
    }
}

export default Todo;