export { theList, Todo }

const theList = [];

export const menuItems = [
    { label: "All", list: [] },

]

class Todo {
    constructor(title, description, dueDate, priority, project, id, completed) {
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
        this.project = project;
        this.id = id;
        this.completed = false;
    }

    //methods responsible only for itself (editing, compliting, changing priority)

    editTodo(titleNew, descriptionNew, dueDateNew, priorityNew, projectNew, completedNew) {
        this.title = titleNew;
        this.description = descriptionNew;
        this.dueDate = dueDateNew;
        this.priority = priorityNew;
        this.project = projectNew;
        this.completed = completedNew;
        console.log(menuItems);
    }

    toggleCompleteTodo() {
        this.completed = !this.completed;
    }

    set updatePriority(priorityNew) {
        // use set
        this.priority = priorityNew;
    }
}

//manager classes (so things that can't do to it self (deleting, creating, get todos by  projectname))
export function getProjectEntry(label) {
    //if the project is not found, use "All"
    return menuItems.find((item) => item.label === label) || menuItems[0];
}

export function createTodo(title, description, dueDate, priority, project, completed) {
    const id = crypto.randomUUID();
    const addTodo = new Todo(title, description, dueDate, priority, project, id, completed);

    const targetProject = getProjectEntry(project);
    targetProject.list.push(addTodo);

    if (targetProject.label !== "All") {
        menuItems[0].list.push(addTodo);
    }

    return addTodo;
}


export function deleteTodo(id) {
    /*const index = theList.findIndex(todo => todo.id === id);

    if (index !== -1) {
        theList.splice(index, 1);
    }*/

    //remove it from every list (its project and "All")
    menuItems.forEach((item) => {
        item.list = item.list.filter(todo => todo.id !== id);
    });
}

export function constructNewProject(newProject) {
    if (!newProject || menuItems.some((item) => item.label === newProject)) return;
    menuItems.push({ label: newProject, list: [] });
}

export function deleteProject(label) {
    if (label === "All") return;
    //let index = menuItems.indexOf(label);
    //menuItems.splice(index, 1);

    let index = menuItems.findIndex((item) => item.label === label);
    if (index === -1) return;
    menuItems[index].list.forEach((todo) => {
        menuItems[0].list = menuItems[0].list.filter(t => t.id !== todo.id);
    });
    menuItems.splice(index, 1);

}