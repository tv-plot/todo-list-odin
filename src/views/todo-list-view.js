import { TodoView } from "./todo-view.js";
import Todo from "../models/todo-model.js";

export { TodoListView };

class TodoListView {
    constructor(todos, onNewTodoAddedCb, onTodoDeletedCb, onTodoClickedCb, onStateChanged) {
        this.addTodoForm = document.getElementById("todo-input-form");
        this.todosContainer = document.getElementById("todos-container");
        this.todoList = document.getElementById("todo-list");
        this.noTasksInfo = document.getElementById("no-tasks-info");
        this.completedList = document.getElementById("completed-todo-list");
        this.onStateChanged = onStateChanged;
        this.selectedTodoId = null;

        this.#createTodoHandler(onNewTodoAddedCb, onTodoDeletedCb, onTodoClickedCb);
        this.update(todos, onTodoDeletedCb, onTodoClickedCb);
    }

    update(todoList, onTodoDeletedCb, onTodoClickedCb) {
        this.todoList.replaceChildren();
        this.completedList.replaceChildren();

        if (todoList.length === 0) {
            this.noTasksInfo.hidden = false;
            this.todosContainer.hidden = true;
        } else {
            this.noTasksInfo.hidden = true;
            this.todosContainer.hidden = false;
        }

        todoList.forEach(todo => {
            this.#addViewToTheList(todo, onTodoDeletedCb, onTodoClickedCb);
        });
    }

    #createTodoHandler(onNewTodoAddedCb, onTodoDeletedCb, onTodoClickedCb) {
        this.addTodoForm.addEventListener("submit", e => {
            e.preventDefault();

            const formData = new FormData(e.target);
            const data = Object.fromEntries(formData.entries());            
            if (!data.title || data.title.trim() === '') {
                return;
            }

            const todo = new Todo(null, data.title, data.dueDate, data.priority, "", false, this.onStateChanged);

            this.#addViewToTheList(todo, onTodoDeletedCb, onTodoClickedCb);
            onNewTodoAddedCb(todo);

            e.target.reset();
        });
    }

    #addViewToTheList(todo, onTodoDeletedCb, onTodoClickedCb) {
        const todoView = new TodoView(todo, e => {
            const todoContainer = document.getElementById(todo.id);
            if (e.target.checked) {
                this.completedList.appendChild(todoContainer);
            } else {
                this.todoList.appendChild(todoContainer);
            }
        }, onTodoDeletedCb);
        todoView.getView().addEventListener("click", e => {
            this.selectedTodoId = todo.id;
            this.#updateActiveTodo();
            onTodoClickedCb(todo, (changes) => {
                todo.updateModel(changes);
                todoView.onModelChange();
            });
        });

        if (!todo.completed) {
            this.todoList.appendChild(todoView.getView());
        } else {
            this.completedList.appendChild(todoView.getView());
        }
    }

    #updateActiveTodo() {
        for (const todoRow of this.todoList.children) {
            if (todoRow.id === this.selectedTodoId) {
                todoRow.classList.add("todo-active");
            } else {
                todoRow.classList.remove("todo-active");
            }
        }

        for (const todoRow of this.completedList.children) {
            if (todoRow.id === this.selectedTodoId) {
                todoRow.classList.add("todo-active");
            } else {
                todoRow.classList.remove("todo-active");
            }
        }
    }
}