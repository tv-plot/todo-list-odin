export { TodoView };

class TodoView {
    constructor(todo, onCompletedCallback, onDeleteCallback) {
        this.todo = todo;
        this.todoView = document.createElement("div");
        this.todoView.id = todo.id;
        this.todoView.classList.add("todo-view");

        const todoViewLeft = document.createElement("div");
        todoViewLeft.classList.add("todo-view-left");

        const completedCheckbox = this.#createCheckbox(onCompletedCallback);
        this.titleView = this.#createTitle();
        const dueDateView = this.#createDueDate();
        const deleteControl = this.#createDeleteControl(onDeleteCallback);

        todoViewLeft.appendChild(completedCheckbox);
        todoViewLeft.appendChild(this.titleView);
        this.todoView.appendChild(todoViewLeft);
        this.todoView.appendChild(dueDateView);
        this.todoView.appendChild(deleteControl);

        this.#updatePriority();
    }

    getView() {
        return this.todoView;
    }

    setActive() {
        this.todoView.classList.add("todo-active");
    }

    resetActive() {
        this.todoView.classList.remove("todo-active");
    }

    #createCheckbox(onClickCallback) {
        const container = document.createElement("div");
        this.checkboxElement = document.createElement("input");
        this.checkboxElement.setAttribute("type", "checkbox");
        this.checkboxElement.setAttribute("aria-label", "Change task completion status");
        this.#updateCheckbox();
        this.checkboxElement.addEventListener("change", e => {
            this.todo.toggleCompleted();
            onClickCallback(e);
        });
        this.checkboxElement.addEventListener("click", e => {
            e.stopPropagation();
        });

        container.appendChild(this.checkboxElement);
        return container;
    }

    #createTitle() {
        const container = document.createElement("div");
        container.classList.add("todo-view-title");
        this.titleElement = document.createElement("span");
        this.titleElement.textContent = this.todo.title;

        if (this.todo.priority === 'high') {
            container.classList.add("prio-high");
        } else if (this.todo.priority === 'medium') {
            container.classList.add("prio-medium");
        } else if (this.todo.priority === 'low') {
            container.classList.add("prio-low");
        }

        container.appendChild(this.titleElement);
        return container;
    }

    #createDueDate() {
        const container = document.createElement("div");
        container.classList.add("due-date-info");
        this.dueDateElement = document.createElement("span");
        this.dueDateElement.textContent = this.todo.dueDate;

        container.appendChild(this.dueDateElement);
        return container;
    }

    #createDeleteControl(onDeleteCb) {
        this.deleteBtn = document.createElement("button");
        this.deleteBtn.classList.add("delete-todo");
        this.deleteBtn.addEventListener("click", e => {
            e.stopPropagation();
            this.todoView.remove();
            onDeleteCb(this.todo.id);
        });
        this.deleteBtn.setAttribute("aria-label", "Delete todo");
        return this.deleteBtn;
    }

    onModelChange() {
        this.#updateCheckbox();
        this.#updatePriority();
        this.dueDateElement.textContent = this.todo.dueDate;
        this.titleElement.textContent = this.todo.title;
    }

    #updateCheckbox() {
        this.checkboxElement.checked = this.todo.completed;
        
    }

    #updatePriority() {
        this.titleView.classList.remove("prio-high");
        this.titleView.classList.remove("prio-low");
        this.titleView.classList.remove("prio-medium");
        if (this.todo.priority === "high") {
            this.titleView.classList.add("prio-high");
        } else if (this.todo.priority === "low") {
            this.titleView.classList.add("prio-low");
        } else {
            this.titleView.classList.add("prio-medium");
        }
    }
}