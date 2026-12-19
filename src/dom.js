import { theList, projects, createTodo, constructNewProject, deleteTodo } from "./logic.js";

const body = document.querySelector("body");
const app = document.createElement("div");
app.classList.add("app");
body.append(app);

console.log(theList);
const currentList = theList;



let isVisible = false;

export function displayList() {
    app.replaceChildren();

    //change it to async and await
    setTimeout(() => {
        for (let i = 0; i < currentList.length; i++) {

            const containerTodo = document.createElement("div");
            const check = document.createElement("div");
            const titleH = document.createElement("h3");
            const descriptionP = document.createElement("p");
            const dueDateP = document.createElement("p");
            const priorityP = document.createElement("p");
            const completedP = document.createElement("P");
            console.log("hi");

            titleH.textContent = currentList[i].title;
            descriptionP.textContent = currentList[i].description;
            dueDateP.textContent = currentList[i].dueDate;
            priorityP.textContent = currentList[i].priority;

            check.classList.add("check");
            containerTodo.classList.add("containerTodo")
            titleH.classList.add("title");
            descriptionP.classList.add("description");
            dueDateP.classList.add("dueDate");
            if (currentList[i].priority == "important") {
                priorityP.classList.add("important");
            } else if (currentList[i].priority == "very important") {
                priorityP.classList.add("veryImportant");
            } else {
                priorityP.classList.add("notImportant");
            }

            //it these if elses goes well with all the solid principles?
            //shouldn't i use the togglecompleteedoto method from the class
            check.addEventListener("click", () => {
                currentList[i].completed = !currentList[i].completed;
                console.log(currentList[i]);
                const juste = document.createElement("i");
                if (currentList[i].completed == true) {
                    check.classList.add("checked");
                    juste.className = 'fa-solid fa-check';
                    check.append(juste);
                } else {
                    check.classList.remove("checked");
                    check.replaceChildren();
                }
            });

            const editBtn = document.createElement('i');
            editBtn.className = 'fa-solid fa-pen';
            editBtn.classList.add("editBtn");
            editBtn.addEventListener('click', function () {
                //the methods inside the claass, how to acces them?
                editTodoDom();
                displayList();
            });

            const deleteBtn = document.createElement('i');
            deleteBtn.className = 'fa-solid fa-trash';
            deleteBtn.classList.add("deleteBtn");
            let id = currentList[i].id;
            deleteBtn.addEventListener('click', function () {
                deleteTodo(id);
                displayList();
            });

            containerTodo.append(check, titleH, descriptionP, dueDateP, priorityP, completedP, editBtn, deleteBtn);
            app.append(containerTodo);
        }
    }, 0)


}

function editTodoDom() {
    document.getElementById("inputTitle").value;

}

export function displayNav() {
    const navbar = document.createElement("div");
    const menubtn = document.createElement("i");
    const homebtn = document.createElement("i");
    const addnew = document.createElement("i");

    menubtn.className = 'fa-solid fa-bars';
    homebtn.className = 'fa-solid fa-house';
    addnew.className = 'fa-solid fa-plus';

    navbar.classList.add("navbar");
    menubtn.classList.add("menubtn");
    homebtn.classList.add("homebtn");
    addnew.classList.add("addnew");


    addnew.addEventListener("click", addNewTodo);
    menubtn.addEventListener('click', () => {
        isVisible = !isVisible;
        isVisible ? displayMenu() : hideMenu();
    });

    navbar.append(menubtn, homebtn, addnew);
    body.append(navbar);

}

function hideMenu() {
    isVisible = false;
    const menu = document.querySelector(".menu");
    menu.remove();
}

export function displayMenu() {
    isVisible = true;
    const menuItems = [
        { label: "All",/* action: () => displayList() */ },
        // TTTTTTTTTTTTTTTTTOOOOOOOOOOOOOOOOOOODDDDDDDDDDDDDDOOOOOOOOOO
        //{label :"Today", action: () => },
        //{label :"Today", action: () => }
    ]
    projects.forEach((project) => {
        menuItems.push(project);
        console.log(menuItems);
    })

    const menu = document.createElement("nav");
    menu.classList.add("menu");
    const ul = document.createElement("ul");

    menuItems.forEach(({ label, /*action*/ }) => {
        const li = document.createElement("li");
        li.textContent = label;
        li.classList.add(label);
        li.style.cursor = "pointer";

        //li.addEventListener("click", action);

        ul.append(li);
    })

    const newProjectBtn = document.createElement('button');
    newProjectBtn.textContent = "+ New Project";
    newProjectBtn.classList.add("newProjectBtn");
    newProjectBtn.addEventListener('click', addNewProject);

    menu.append(ul, newProjectBtn);
    body.append(menu);
}

export function addNewTodo() {

    const dialog = document.createElement('dialog');
    const { formTitle, ZTITLE, form } = ShowTheForm();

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
        let dueDate = document.getElementById("inputDueDate").value;
        let priority = document.getElementById("inputPriority").value;
        let project = document.getElementById("selectProject").value;

        createTodo(title, description, dueDate, priority, project, false);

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
        { value: "meduim", label: "meduim", selected: false },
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

    projects.forEach(({ value, selected }) => {
        const option = document.createElement("option");
        option.value = value;
        if (selected) {
            option.selected = true;
        }
        selectProject.appendChild(option);
    });

    form.append(labelTitle, inputTitle, labelDescription, inputDescription, labelDueDate, inputDueDate, labelPriority, inputPriority, labelProject, selectProject,);

    form.reset();

    displayList();
    return { formTitle, form };
}

export function addNewProject() {
    const dialog = document.createElement('dialog');
    const formTitle = document.createElement("p");
    formTitle.textContent = "Add new task";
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
    labelTitle.htmlFor = 'inputitle';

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
        displayMenu();

        console.log(projects);



        //THE TODOS TTTTTOOOOODDDDDDOOOOOOOOSSSSS ******************************************************************************////////////////////////////////////////////////////////////////////////////////////////////
        //adding new project, ig actually this part, the hadling should be in the logic
        // aslan abel ma balish zabet lcode ba3d 3ende add new project and filter by project - an hadling the due dates
        //AND WHEN I CHECK A TODO, DO I WANT TO REMOVE IT FROM THE DOM? IF YES DO NEW FUNCTION
    });

    form.append(labelTitle, inputTitle, submitBtn);
    dialog.append(closeBtn, formTitle, form);
    body.append(dialog);
    dialog.showModal();
}

