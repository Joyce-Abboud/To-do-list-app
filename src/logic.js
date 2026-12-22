export { theList, Todo }

const theList = [];

export const menuItems = [
    { label: "All",/* action: () => displayList() */ },
    // TTTTTTTTTTTTTTTTTOOOOOOOOOOOOOOOOOOODDDDDDDDDDDDDDOOOOOOOOOO
    //{label :"Today", action: () => },
    //{label :"Today", action: () => }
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
export function createTodo(title, description, dueDate, priority, project, completed) {
    const id = crypto.randomUUID();
    const addTodo = new Todo(title, description, dueDate, priority, project, id, completed);
    theList.push(addTodo);

}


export function deleteTodo(id) {
    const index = theList.findIndex(todo => todo.id === id);

    if (index !== -1) {
        theList.splice(index, 1);
    }
    console.log(theList);
}

//Done
export function selectTodoByProject(projectName) {
    // return array of the slected todo which had the same project
    const returnedByProject = theList.filter((todo) => todo.project == projectName);
    console.log(returnedByProject);
    return returnedByProject;
}

export function constructNewProject(newProject) {

    menuItems.push({ "label": newProject });
}

export function deleteProject(label) {
    let index = menuItems.indexOf(label);
    menuItems.splice(index, 1);
}