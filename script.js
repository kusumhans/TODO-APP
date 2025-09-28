
console.log("Welcome to my todos app");
let todos = [];

let todoDataList = document.getElementById("todo-data-list");
let saveButton = document.getElementById("save-todo");
let todoInputBar = document.getElementById("todo-input-bar");
let getPendingTodosButton = document.getElementById("get-todos")

getPendingTodosButton.addEventListener("click", ()=> {
    todos = todos.filter((todo) => todo.status !== "finished");
    reRenderTodos();
})

todoInputBar.addEventListener("keyup", function toggleSaveButton(){
    let todotext = todoInputBar.value;
    if(todotext.length == 0){
        if(saveButton.classList.contains("disabled"))return;
        saveButton.classList.add("disabled")
    }
     else if(saveButton.classList.contains("disabled")){
        saveButton.classList.remove("disabled")
     }
})

saveButton.addEventListener( "click", function getTextAndTodo(){
    let todotext = todoInputBar.value;
    if(todotext.length == 0)return;
    let todo = {text: todotext, status:'In progress', FinishedButtontext: 'finished'}
    todos.push(todo)
    addTodo(todo, todos.length);
    todoInputBar.value = ''
})
function reRenderTodos(){
      todoDataList.innerHTML = '';
    todos.forEach( (element, idx)=> {
        addTodo(element, idx+1)
    })
}
function removeTodo(event){
    // console.log("clicked", event.target.parentElement.parentElement.parentElement)
    // event.target.parentElement.parentElement.parentElement.remove()
    let deleteButtonPressed = event.target;
    let indexTodoRemoved = Number(deleteButtonPressed.getAttribute("todo-idx"))
    todos.splice(indexTodoRemoved, 1)
    reRenderTodos()
}
function finishedTodo(event){
    let finishedButtonPressed =  event.target;
    let indexToBefinished = Number(finishedButtonPressed.getAttribute("todo-idx"))
    if(todos[indexToBefinished].status == "finished" ){
       todos[indexToBefinished].status = "In Progress";
       todos[indexToBefinished].FinishedButtontext = "finished"
    }else{
        todos[indexToBefinished].status = "finished"
        todos[indexToBefinished].FinishedButtontext = "undo"

    }
    todos.sort( (a,b) => {
    if(a.status == 'finished'){
        return 1;
    }return -1;
})
    reRenderTodos()
}
function editTodo(event){
    let editButtonPressed =  event.target;  
    let indexToEdit = Number(editButtonPressed.getAttribute("todo-idx"))
    let detailDiv = document.querySelector(`div[todo-idx= "${indexToEdit}"]`);
    let input = document.querySelector(`input[todo-idx= "${indexToEdit}"]`);
    detailDiv.style.display="none";
    input.type="text";
    input.value = detailDiv.textContent;
}

function saveEditedTodo(event){
    input = event.target;
    let indexToEdit = Number(input.getAttribute("todo-idx"))
    let detailDiv = document.querySelector(`div[todo-idx= "${indexToEdit}"]`); 

    if(event.keyCode == 13){
        detailDiv.textContent=input.value;
        detailDiv.style.display="block";
        input.type="hidden";
        input.value='';

    }    
}

function addTodo(todo, todoCount){
    console.log("called add todo")
let rowDiv = document.createElement("div");
let todoItem = document.createElement("div")
let todoNo = document.createElement("div")
let todoDetail = document.createElement("div")
let todoStatus = document.createElement("div")
let todoAction = document.createElement("div")
let deleteButton = document.createElement("button")
let finishedButton = document.createElement("button")
let editButton = document.createElement("button")
let hiddenInput = document.createElement("input")
let hr = document.createElement("hr")


// Adding classes
rowDiv.classList.add("row")
todoItem.classList.add("todo-item", "d-flex", "flex-row", "justify-content-between", "align-item-center");
todoNo.classList.add("todo-no");
todoDetail.classList.add("todo-detail");
todoStatus.classList.add("todo-status");
todoAction.classList.add("todo-action", "d-flex","justify-content-start","align-item-center", "gap-2");
deleteButton.classList.add("btn", "btn-danger","delete-todo");
finishedButton.classList.add("btn", "btn-success","finish-todo");
editButton.classList.add("btn", "btn-warning","edit-todo");
hiddenInput.classList.add("form-control","todo-detail")

finishedButton.setAttribute("todo-idx",todoCount-1 )
deleteButton.setAttribute("todo-idx",todoCount-1 )
editButton.setAttribute("todo-idx", todoCount-1)
todoDetail.setAttribute("todo-idx", todoCount-1)
hiddenInput.setAttribute("todo-idx", todoCount-1)
hiddenInput.addEventListener("keypress", saveEditedTodo)


deleteButton.onclick = removeTodo
finishedButton.onclick = finishedTodo
editButton.onclick = editTodo;
hiddenInput.type = "hidden"

todoNo.textContent = `${todoCount}.`;
todoDetail.textContent = todo.text;
todoStatus.textContent = todo.status;
deleteButton.textContent = "Delete"
finishedButton.textContent = todo.FinishedButtontext;
editButton.textContent = "edit"

todoAction.appendChild(deleteButton);
todoAction.appendChild(finishedButton);
todoAction.appendChild(editButton)


todoItem.appendChild(todoNo);
todoItem.appendChild(todoDetail);
todoItem.appendChild(hiddenInput)
todoItem.appendChild(todoStatus);
todoItem.appendChild(todoAction);

rowDiv.appendChild(todoItem)
rowDiv.appendChild(hr)

todoDataList.appendChild(rowDiv);
}





// basic knowledge about event handlers-------------------------
// 

// let getTodoButton = document.getElementById("get-todos")
// // Register an event listner it is the example of event handler 

// // there are two way to use event handler 
// // 1. 
// getTodoButton.addEventListener("click", () => {
//     console.log("clicked");
// }) 
// // 2.
// getTodoButton.addEventListener("click",handler) 
// function handler(){
//     console.log("clicked wow");
// }
// // there is also a differnt types of event which is mouseover

// // ex
// getTodoButton.addEventListener("mouseover",handler) 
// function handler(){
//     console.log("clicked wow");
// }
// // or mouseout
// // ex
// getTodoButton.addEventListener("mouseout", () => {
//     console.log("out of the button");
// }) 

// // / there is another way to register an event listener onclick which is also event
// // ex
// getTodoButton.onclick = ()=> {
//     console.log("clicked wow and event ");

// }

// / there is another way to register an event listener onclick  inside the html code but the fuction which is work as the handler is inside the js ex

function clickBtn(){
    console.log("clicked wow and handler");
}