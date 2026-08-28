export { TodoDetailsView };

class TodoDetailsView {
    constructor() {
        this.activeTodoId = null;
        this.controller = new AbortController();
        this.dueDate = document.getElementById("dueDateDetails");
        this.priorityElement = document.getElementById("priorityDetails");
        this.detailsTitleElement = document.getElementById("detailsTitle");
        this.detailsDescriptionElement = document.getElementById("detailsDescription");
        this.detailsContainer = document.getElementById("todo-details-container");
        this.noTaskSelectedInfo = document.getElementById("no-task-selected-info");

        this.detailsContainer.hidden = true;
    }

    displayTodoDetails(todo, onDetailsChangeCb) {
        this.resetView();
        this.activeTodoId = todo.id;
        this.detailsContainer.hidden = false;
        this.noTaskSelectedInfo.hidden = true;
        this.controller = new AbortController();
        const { signal } = this.controller;
        this.dueDate.value = todo.dueDate;

        this.dueDate.addEventListener("change", e => {
            onDetailsChangeCb({dueDate: e.target.value});
        }, { signal });

        this.priorityElement.value = todo.priority;
        this.priorityElement.addEventListener("change", e => {
            onDetailsChangeCb({priority: e.target.value});
        }, { signal });

        this.detailsTitleElement.value = todo.title;
        this.detailsTitleElement.addEventListener("change", e => {
            onDetailsChangeCb({title: e.target.value});
        }, { signal });

        this.detailsDescriptionElement.value = todo.description;
        this.detailsDescriptionElement.addEventListener("change", e => {
            onDetailsChangeCb({description: e.target.value});
        }, { signal });
    }

    resetView(todoId) {
        if (todoId != null && this.activeTodoId != todoId) {
            return;
        }
        this.dueDate.value = "";
        this.priorityElement.value = "medium";
        this.detailsTitleElement.value = "";
        this.detailsDescriptionElement.value = "";
        this.controller.abort();
        this.activeTodoId = null;
        this.detailsContainer.hidden = true;
        this.noTaskSelectedInfo.hidden = false;
    }
}
