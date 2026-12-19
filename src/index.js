import "./styles.css";
import { theList, Todo, createTodo, deleteTodo, selectTodoByProject } from "./logic.js";
import { displayList, displayMenu, displayNav } from "./dom.js";

const link = document.createElement('link');
link.rel = 'stylesheet';
link.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css';
document.head.appendChild(link);

displayNav();
displayList();


//tests
createTodo("el3ab", "cpm2", "lyoum", "important", "le3eb", true);
createTodo("el3ab", "heartopia", "lyoum", "important", "le3eb", true);
createTodo("ekooul", "apple", "lyoum", "imp", "akel", true);
selectTodoByProject("le3eb");

theList[2].editTodo("echrab", "m", "m", "m", "m", false);
theList[2].toggleCompleteTodo();
