export { ProjectListItem };

class ProjectListItem {
    constructor(id, name) {
        this.view = document.createElement("li");
        this.view.id = id;
        this.view.textContent = name;
    }

    getView() {
        return this.view;
    }
}