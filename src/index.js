import "./styles.css";
import { theList, Todo, createTodo, deleteTodo, menuItems } from "./logic.js";
import { displayList, displayMenu, displayNav } from "./dom.js";

const link = document.createElement('link');
link.rel = 'stylesheet';
link.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css';
document.head.appendChild(link);

displayNav();
displayList(menuItems[0]);


//tests
createTodo("el3ab", "cpm2", "23-12-2026", "meduim", "le3eb", true);
createTodo("el3ab", "heartopia", "24-12-2026", "high", "All", true);
createTodo("ekooul", "apple", "23-12-2026", "low", "All", true);



//theList[2].editTodo("echrab", "m", "m", "m", "le3eb", false);
//theList[2].toggleCompleteTodo();
