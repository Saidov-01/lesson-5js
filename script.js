const my_List = document.getElementById("my_List");
const addingEnd = document.getElementById("addingEnd");


const addingElementEnd = () => {
    let newTodoTag = document.createElement("li");
    let newTextTodo = document.createTextNode('- Элемент добавлено в конец');
    newTodoTag.appendChild(newTextTodo);
    my_List.append(newTodoTag);
} 




const addingStart = document.getElementById("addingStart");

const addingElementStart = () => {
    let newTodoTag = document.createElement("li");
    let newTextTodo = document.createTextNode('- Элемент добавлено в начало');
    newTodoTag.prepend(newTextTodo);
    my_List.prepend(newTodoTag);
} 




const firstLi = my_List.querySelector('li_1');
const deletingStart = document.getElementById("deletingStart");

const deletingElementStart = () => {
  li_1.remove();
}




const deletingEnd = document.getElementById("deletingEnd");
const lastLi = my_List.querySelector('li_3');

const deletingElementEnd = () => {
    li_3.remove();
};



const myButton = document.getElementById('destroyBtn');
const body = document.body;
const destroyBtn = () => {
body.innerHTML = '';
body.style.backgroundColor = 'black';

}