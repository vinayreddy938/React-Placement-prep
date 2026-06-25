document.addEventListener("DOMContentLoaded",function(){
    const todoForm = document.querySelector(".todo-form");
    const todoInput = document.querySelector(".todo-input");
    const todoList = document.querySelector(".todo-list");
    const todoSubmit = document.querySelector(".todo-submit");
    let editMode = false;
    let editItem=null;
    todoForm.addEventListener("submit",function(event){
        event.preventDefault();
        const todoText = todoInput.value.trim();
        if(todoText!==""){
            //add todos
            if(editMode){
                if(editMode){
                    editItem.firstChild.textContent = todoText;
                    todoSubmit.innerText = "Add Todo";
                    editMode = false;
                    editItem = null;
                }
            }else{
            addTodoItem(todoText);
            }
            
        }else{
            console.log("clicked")
            alert("please enter a valid task");
        }

    })
    todoList.addEventListener("click",function(event){
        const target = event.target;
        if(target.tagName == 'BUTTON'){
            const todoItem = target.parentNode;
            if(target.innerText == 'delete' ){
                todoItem.remove(); // delete todo
            }else if(target.innerText==='edit'){
                editMode = true;
                editItem = todoItem;
                todoSubmit.innerText = 'edit Todo';
                todoInput.value = todoItem.firstChild.textContent;
                todoInput.focus(); // we dont have a mouse we put foucs if we click tabl it will be moving
                
            }

        }
    })
    function addTodoItem(todoText){
        const todoItem = document.createElement("li");
        const editButton = document.createElement("button");
        const deleteButton = document.createElement("button");
        todoItem.innerHTML = `<span>${todoText}</span>`;
        editButton.textContent = "edit";
        deleteButton.textContent="delete"; 
        todoItem.appendChild(editButton);//or prepend
        todoItem.appendChild(deleteButton);
         todoList.appendChild(todoItem);
    }
})