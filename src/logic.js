export { theList, Todo }
import { isToday, parseISO } from "date-fns";

const theList = [];

export const menuItems = [
    { label: "All", list: [] },
]

class Todo {
    constructor(title, description, dueDate, priority, project, id, completed) {
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;//format(dueDate, "dd/MM/yyyy");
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
        save();
    }

    toggleCompleteTodo() {
        this.completed = !this.completed;
        console.log(menuItems);
        save();
    }

    set updatePriority(priorityNew) {
        // use set
        this.priority = priorityNew;
        save();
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
    save();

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
    save();
}

export function constructNewProject(newProject) {
    if (!newProject || menuItems.some((item) => item.label === newProject)) return;
    menuItems.push({ label: newProject, list: [] });
    save();
}

export function deleteProject(label) {
    if (label === "All") return;

    let index = menuItems.findIndex((item) => item.label === label);
    if (index === -1) return;
    menuItems[index].list.forEach((todo) => {
        menuItems[0].list = menuItems[0].list.filter(t => t.id !== todo.id);
    });
    menuItems.splice(index, 1);
    save();

}

export function todayList() {
    return menuItems[0].list.filter((todo) => isToday(todo.dueDate));
}

export function save() {
    localStorage.setItem("todoData", JSON.stringify(menuItems));
}

export function load() {
    const data = JSON.parse(localStorage.getItem("todoData"));
    if (!data) return;

    const byId = new Map(); // so "All" and a project share the same todo

    const projects = data.map(({ label, list }) => ({
        label,
        list: list.map((item) => {
            if (!byId.has(item.id)) {
                const todo = Object.assign(Object.create(Todo.prototype), item);
                todo.dueDate = parseISO(item.dueDate ?? "");
                byId.set(item.id, todo);
            }
            return byId.get(item.id);
        }),
    }));

    menuItems.splice(0, menuItems.length, ...projects);
}