import { theList, createTodo, constructNewProject, menuItems, deleteTodo, deleteProject, getProjectEntry, Todo, todayList, load, save } from "./logic.js";
import { format, parseISO, isValid } from "date-fns";

const body = document.querySelector("body");
const app = document.createElement("div");
app.classList.add("app");
body.append(app);

let currentLabel = "All";

let isVisible = false;
load();

export function displayList(label = currentLabel, list) {
    console.log("displayList got:", label, list);
    const project = getProjectEntry(label);
    currentLabel = project.label;
    const currentList = list ?? project.list;
    app.replaceChildren();


    //change it to async and await
    setTimeout(() => {
        for (let j = 0; j < currentList.length; j++) {

            const containerTodo = document.createElement("div");
            const check = document.createElement("div");
            const titleH = document.createElement("h3");
            const descriptionP = document.createElement("p");
            const dueDateP = document.createElement("p");
            const priorityP = document.createElement("i");
            priorityP.className = "fa-brands fa-font-awesome";
            const completedP = document.createElement("P");

            titleH.textContent = currentList[j].title;
            descriptionP.textContent = currentList[j].description;
            dueDateP.textContent = isValid(currentList[j].dueDate)
                ? format(currentList[j].dueDate, "dd-MM-yyyy")
                : "No due date";

            check.classList.add("check");
            containerTodo.classList.add("containerTodo")
            titleH.classList.add("title");
            descriptionP.classList.add("description");
            dueDateP.classList.add("dueDate");

            if (currentList[j].priority == "low") {
                priorityP.classList.add("low");
            } else if (currentList[j].priority == "medium") {
                priorityP.classList.add("medium");
            } else {
                priorityP.classList.add("high");
            }

            //keeps the check mark when you switch between projects
            const showCheck = () => {
                check.replaceChildren();
                check.classList.toggle("checked", currentList[j].completed);
                if (currentList[j].completed) {
                    const juste = document.createElement("i");
                    juste.className = 'fa-solid fa-check';
                    check.append(juste);
                }
            };
            showCheck();

            //it these if elses goes well with all the solid principles?
            //shouldn't i use the togglecompleteedoto method from the class
            check.addEventListener("click", () => {
                currentList[j].toggleCompleteTodo();
                console.log(currentList[j]);
                showCheck();
                save();
            });

            const editBtn = document.createElement('i');
            editBtn.className = 'fa-solid fa-pen';
            editBtn.classList.add("editBtn");

            editBtn.addEventListener('click', () => {
                editTodoDom(currentList[j]);
                save();
            });


            const deleteBtn = document.createElement('i');
            deleteBtn.className = 'fa-solid fa-trash';
            deleteBtn.classList.add("deleteBtn");
            let id = currentList[j].id;
            deleteBtn.addEventListener('click', function () {
                deleteTodo(id);
                displayList();
                save();
            });

            containerTodo.append(check, titleH, descriptionP, dueDateP, priorityP, completedP, editBtn, deleteBtn);
            app.append(containerTodo);
        }
    }, 0)


}

function editTodoDom(Todo) {
    const dialog = document.createElement('dialog');
    dialog.addEventListener('close', () => dialog.remove());
    const { formTitle, form, } = ShowTheForm();
    formTitle.textContent = "Edit task";

    const closeBtn = document.createElement("i");
    closeBtn.className = 'fa-solid fa-x';
    closeBtn.addEventListener('click', () => {
        dialog.close();
    });


    const submitBtn = document.createElement('button');

    submitBtn.type = 'submit';
    submitBtn.classList.add("submitBtn");
    submitBtn.textContent = 'Save';
    submitBtn.addEventListener('click', (event) => {
        event.preventDefault();
        let title = document.getElementById("inputTitle").value;
        let description = document.getElementById("inputDescription").value;
        let dueDate = parseISO(document.getElementById("inputDueDate").value);
        let priority = document.getElementById("inputPriority").value;
        let project = document.getElementById("selectProject").value;
        dialog.close();

        let oldProject = Todo.project;

        Todo.editTodo(title, description, dueDate, priority, project, Todo.completed);
        if (project !== oldProject) {
            const oldFolder = getProjectEntry(oldProject);
            const newFolder = getProjectEntry(project);

            console.log(oldFolder);
            console.log(newFolder);

            if (oldFolder.label !== "All") {
                oldFolder.list = oldFolder.list.filter(t => t.id !== Todo.id);

                console.log(oldFolder);
                console.log(newFolder);

            }
            if (newFolder.label !== "All") {
                newFolder.list.push(Todo);

                console.log(oldFolder);
                console.log(newFolder);
            }
        }
        save();
        displayList();//Todo.project


    });
    dialog.append(closeBtn, formTitle, form, submitBtn);
    body.append(dialog);
    document.getElementById("inputTitle").value = Todo.title;
    document.getElementById("inputDescription").value = Todo.description;
    document.getElementById("inputDueDate").value =
        isValid(Todo.dueDate) ? format(Todo.dueDate, "yyyy-MM-dd") : "";
    document.getElementById("inputPriority").value = Todo.priority;
    document.getElementById("selectProject").value = Todo.project;
    dialog.showModal();
    save();
}

export function displayNav() {
    const navbar = document.createElement("div");
    const menubtn = document.createElement("i");
    const homebtn = document.createElement("i");
    const addnew = document.createElement("i");
    const today = document.createElement("i");

    menubtn.className = 'fa-solid fa-bars';
    homebtn.className = 'fa-solid fa-house';
    addnew.className = 'fa-solid fa-plus';
    today.className = 'fa-solid fa-calendar';

    navbar.classList.add("navbar");
    menubtn.classList.add("menubtn");
    homebtn.classList.add("homebtn");
    addnew.classList.add("addnew");


    addnew.addEventListener("click", addNewTodo);
    homebtn.addEventListener("click", () => displayList("All"));
    menubtn.addEventListener('click', () => {
        isVisible = !isVisible;
        isVisible ? displayMenu() : hideMenu();
    });

    today.addEventListener('click', () => displayList("All", todayList()));


    navbar.append(menubtn, homebtn, addnew, today);
    body.append(navbar);

}

function hideMenu() {
    isVisible = false;
    const menu = document.querySelector(".menu");
    menu.remove();
}

export function displayMenu() {
    document.querySelector(".menu")?.remove();
    isVisible = true;

    const menu = document.createElement("nav");
    menu.classList.add("menu");
    const ul = document.createElement("ul");

    menuItems.forEach(({ label }) => {
        const li = document.createElement("li");
        li.textContent = label;
        li.style.cursor = "pointer";

        const deleteProjectbtn = document.createElement("li");
        deleteProjectbtn.className = "fa-solid fa-trash";
        deleteProjectbtn.classList.add("deleteProjectbtn");


        li.addEventListener("click", () => {
            displayList(label);
        });

        deleteProjectbtn.addEventListener("click", () => {
            deleteProject(label);
            displayMenu();
            displayList();
        });

        ul.append(li, deleteProjectbtn);
    })

    const newProjectBtn = document.createElement('button');
    newProjectBtn.textContent = "+ New Project";
    newProjectBtn.classList.add("newProjectBtn");
    newProjectBtn.addEventListener('click', addNewProject);

    menu.append(ul, newProjectBtn);
    body.append(menu);

    console.log(JSON.stringify(menuItems, null, 2));
}

export function addNewTodo() {

    const dialog = document.createElement('dialog');
    //remove the closed dialog, so the next one doesn't have duplicate ids
    dialog.addEventListener('close', () => dialog.remove());
    const { formTitle, form } = ShowTheForm();

    const closeBtn = document.createElement("i");
    closeBtn.className = 'fa-solid fa-x';
    closeBtn.addEventListener('click', () => {
        dialog.close();
    });

    const submitBtn = document.createElement('button');
    submitBtn.type = 'submit';
    submitBtn.classList.add("submitBtn");
    submitBtn.textContent = 'Save';
    submitBtn.addEventListener('click', (event) => {
        event.preventDefault();
        let title = document.getElementById("inputTitle").value;
        let description = document.getElementById("inputDescription").value;
        let dueDate = parseISO(document.getElementById("inputDueDate").value);
        let priority = document.getElementById("inputPriority").value;
        let project = document.getElementById("selectProject").value;
        dialog.close();

        createTodo(title, description, dueDate, priority, project, false);
        displayList();

    });
    dialog.append(closeBtn, formTitle, form, submitBtn);
    body.append(dialog);
    dialog.showModal();


}

function ShowTheForm() {
    const formTitle = document.createElement("p");
    formTitle.textContent = "Add new task";
    formTitle.classList.add("formTitle");


    const form = document.createElement("form");
    form.method = "dialog";

    const labelTitle = document.createElement("label");
    labelTitle.textContent = 'Title: ';
    labelTitle.htmlFor = 'inputTitle';

    const inputTitle = document.createElement("input");
    inputTitle.type = 'text';
    inputTitle.id = 'inputTitle';
    inputTitle.name = 'title';
    inputTitle.required = true;

    const labelDescription = document.createElement("label");
    labelDescription.textContent = "Description";
    labelDescription.htmlFor = 'inputDescription';

    const inputDescription = document.createElement("textarea");
    inputDescription.id = 'inputDescription';
    inputDescription.name = 'inputDescription';
    inputDescription.rows = '4';
    inputDescription.cols = '50';
    inputDescription.placeholder = 'Enter your text here...';

    const labelDueDate = document.createElement("label");
    labelDueDate.textContent = "Due Date";
    labelDueDate.htmlFor = 'inputDueDate';

    const inputDueDate = document.createElement("input");
    inputDueDate.type = 'date';
    inputDueDate.id = 'inputDueDate';
    inputDueDate.name = 'inputDueDate';

    const labelPriority = document.createElement("label");
    labelPriority.textContent = "Priority";
    labelPriority.htmlFor = 'inputPriority';

    const inputPriority = document.createElement("select");
    inputPriority.setAttribute("width", "300");
    //inputPriority.style.width = "350px";
    inputPriority.id = 'inputPriority';

    const priorities = [
        { value: "low", label: "low", selected: false },
        { value: "medium", label: "medium", selected: false },
        { value: "high", label: "high", selected: false },
    ];

    priorities.forEach(({ value, label, selected }) => {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = label;
        if (selected) {
            option.selected = true;
        }
        inputPriority.appendChild(option);
    });

    const labelProject = document.createElement("label");
    labelProject.textContent = "Project";
    labelProject.htmlFor = 'selectProject';

    const selectProject = document.createElement("select");
    selectProject.setAttribute("width", "300");
    //selectProject.style.width = "350px";
    selectProject.id = 'selectProject';

    //"All" is first, so it is the default
    menuItems.forEach(({ label }) => {
        const option = document.createElement("option");
        option.value = label;
        option.textContent = label;
        selectProject.appendChild(option);
    });

    form.append(labelTitle, inputTitle, labelDescription, inputDescription, labelDueDate, inputDueDate, labelPriority, inputPriority, labelProject, selectProject,);

    form.reset();

    return { formTitle, form };
}

export function addNewProject() {
    const dialog = document.createElement('dialog');
    dialog.addEventListener('close', () => dialog.remove());
    const formTitle = document.createElement("p");
    formTitle.textContent = "Add new project";
    formTitle.classList.add("formTitle");

    const closeBtn = document.createElement("i");
    closeBtn.className = 'fa-solid fa-x';
    closeBtn.addEventListener('click', () => {
        dialog.close();
    });

    const form = document.createElement("form");
    form.method = "dialog";

    const labelTitle = document.createElement("label");
    labelTitle.textContent = 'Title: ';
    labelTitle.htmlFor = 'inputitleProject';

    const inputTitle = document.createElement("input");
    inputTitle.type = 'text';
    inputTitle.id = 'inputTitleProject';
    inputTitle.name = 'title';
    inputTitle.required = true;

    const submitBtn = document.createElement('button');
    submitBtn.type = 'submit';
    submitBtn.classList.add("submitBtn");
    submitBtn.textContent = 'Save';
    submitBtn.addEventListener('click', (event) => {
        event.preventDefault();

        let project = document.getElementById("inputTitleProject").value;

        constructNewProject(project);
        form.reset();
        dialog.close();
        dialog.remove();
        displayMenu();

        console.log(menuItems);
    });

    form.append(labelTitle, inputTitle, submitBtn);
    dialog.append(closeBtn, formTitle, form);
    body.append(dialog);
    dialog.showModal();
}