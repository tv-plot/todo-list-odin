class Project {
    constructor(id, name, todos, onStateChange) {
        this.id = id == null ? crypto.randomUUID() : id;
        this.name = name;
        this.todos = todos == null ? [] : todos;
        this.onStateChange = onStateChange;
    }

    addTodo(todo) {
        this.todos.push(todo);
        this.onStateChange();
    }

    removeTodo(todoId) {
        this.todos = this.todos.filter(todo => todo.id !== todoId);
        this.onStateChange();
    }
}

export default Project;