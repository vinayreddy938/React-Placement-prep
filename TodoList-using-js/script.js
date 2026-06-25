document.addEventListener("DOMContentLoaded",function(){
    const todoForm = document.querySelector(".todo-form");
    const todoInput = document.querySelector(".todo-input");
    const todoList = document.querySelector(".todo-list");
    const todoSubmit = document.querySelector(".todo-submit");
    todoForm.addEventListener("submit",function(event){
        event.preventDefault();
        const todoText = todoInput.value.trim();
        if(todoText!==""){
            //add todos
            addTodoItem(todoText);
            
        }else{
            console.log("clicked")
            alert("please enter a valid task");
        }

    })
})