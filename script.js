let tasks = []
function addTask(){
    let inputValue = document.querySelector("#input").value
    tasks.push({
        "title": inputValue,
        "check":false,
        "isEditing": false
    })
    document.querySelector("#input").value = ""
    render()
}

function deleteTask(index){
    tasks.splice(index, 1)
    render()
}


function doneStatus(index){
    let currentStatus = tasks[index]["check"]
    tasks[index]["check"] = !currentStatus;
    render()

}

function editTask(index){
    if(tasks[index]["isEditing"] === true){
        let editInputValue = document.getElementById("edit-input-" + index).value;
        tasks[index]["title"] = editInputValue;
        tasks[index]["isEditing"] = false;
    } else {
        tasks[index]["isEditing"] = true;
    }
    render();
}

function theComponent(inputValue, index, check, isEditing){
    let taskContainerDiv = document.createElement("div");
    taskContainerDiv.setAttribute("class", "taskContainer");

    let statusAndTaskDataDiv = document.createElement("div");
    statusAndTaskDataDiv.setAttribute("class", "statusAndTaskDataDiv");

    
    
    let contentElement; 

    if(isEditing === true){

        contentElement = document.createElement("input");
        contentElement.style.backgroundColor = "rgb(52, 65, 104)";
        contentElement.style.borderStyle = "none";
        contentElement.style.marginLeft = "10px";
        contentElement.value = inputValue;
        contentElement.setAttribute("id", "edit-input-" + index); 
        

        contentElement.style.width = "200px";
        contentElement.style.height = "30px";
        contentElement.style.color = "black";
        contentElement.style.backgroundColor = "white";
    } else {

        contentElement = document.createElement("div");
        contentElement.setAttribute("class", "taskData");
        

        if(check == false){
            contentElement.innerHTML = inputValue;
        } else {
            contentElement.innerHTML = inputValue;
            contentElement.setAttribute("style", "text-decoration: line-through red double 2px;");
        }
    }

    let imgDiv = document.createElement("div");
    imgDiv.setAttribute("class", "imgDiv");
    imgDiv.setAttribute("onclick", `doneStatus(${index})`);
    imgDiv.style.cursor = "pointer";

    let checkStatusImg = document.createElement("img");
    checkStatusImg.setAttribute("class", "checkStatusImg");
    
    
    if(check == false){
        checkStatusImg.setAttribute("src", "unchecked.png"); 
    } else {
        checkStatusImg.setAttribute("src", "checked.jpeg");
    }


    let buttonsDiv = document.createElement("div");
    buttonsDiv.setAttribute("class", "functionButtons");

    let taskEditButton = document.createElement("button");
    taskEditButton.setAttribute("class", "editButton");
    taskEditButton.setAttribute("onclick", `editTask(${index})`);
    
    if(isEditing == false){
        taskEditButton.innerHTML = "Edit";

        taskEditButton.style.backgroundColor = "rgb(222, 161, 6)"; 
    } else {
        taskEditButton.innerHTML = "Save";

        taskEditButton.style.backgroundColor = "rgb(63, 130, 237)"; 
    }

    let taskDeleteButton = document.createElement("button");
    taskDeleteButton.setAttribute("class", "deleteButton");
    taskDeleteButton.setAttribute("onclick", `deleteTask(${index})`);
    taskDeleteButton.innerHTML = "Delete";

    buttonsDiv.appendChild(taskEditButton);
    buttonsDiv.appendChild(taskDeleteButton);

    imgDiv.appendChild(checkStatusImg);
    statusAndTaskDataDiv.appendChild(imgDiv);
    

    statusAndTaskDataDiv.appendChild(contentElement); 
    
    taskContainerDiv.appendChild(statusAndTaskDataDiv);
    taskContainerDiv.appendChild(buttonsDiv);

    return taskContainerDiv;
}




function render(){
    let taskListDiv = document.querySelector("#task-list")
    taskListDiv.parentNode.removeChild(taskListDiv)
    let newTaskListDiv = document.createElement("div");
    newTaskListDiv.setAttribute("id", "task-list");
    document.querySelector("#appBox").appendChild(newTaskListDiv)
    for(let i =0; i<=tasks.length-1; i++){
        let newDiv = theComponent(tasks[i]["title"], i, tasks[i]["check"], tasks[i]["isEditing"])
        newTaskListDiv.appendChild(newDiv)
    }
}