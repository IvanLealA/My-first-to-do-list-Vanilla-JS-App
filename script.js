//Select necesary elements
const form = document.querySelector('.input-field') ;
const input = document.querySelector('input') ;
const taskList = document.querySelector('.task-list') ;

//function to add a task
function addTask(event) {
    //Prevent page from reloading on submissioon 
    event.preventDefault(); 
    //Getting value of the input field
    const inputValue = input.value;
    console.log(inputValue);
    //Create necesary elements for new task
    const listItem = document.createElement('li');
    const TaskDiv = document.createElement('div');
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    const taskName = document.createElement('span');
    taskName.innerText = inputValue;
    const deleteButton = document.createElement('button');
    //Add classes and icons
    TaskDiv.classList.add('task-info');
    deleteButton.classList.add('delete');
    deleteButton.innerHTML = '<i class="fas fa-trash"></i>';

    //append necesary elements li and ul
    taskList.appendChild(listItem);
    listItem.appendChild(TaskDiv);
    listItem.appendChild(deleteButton);
    TaskDiv.appendChild(checkbox);
    TaskDiv.appendChild(taskName);
    //clear input field
    input.value = '';
}

//Function to modify a task
function taskModify(event) {
    const clickedEle = event.target;
    console.log(clickedEle);

    //Check if delete button was clicked
    if (clickedEle.classList[1] === 'fa-trash') {
        const task = clickedEle.parentElement.parentElement;
        console.log(task);
        task.remove();
    }
    //check if text was clicked
    if (clickedEle.tagName.toLowerCase() === 'span') {
        const task = clickedEle.innerHTML;
        clickedEle.innerHTML = `<input class="edit-input" type="text" value="${task}" />`;

        //Add Blur Event
        const editInput = clickedEle.querySelector('input');
        editInput.addEventListener('blur', ()=> {
            const newValue = editInput.value;
            clickedEle.innerHTML = newValue;
        });
    }

}

//Event listener for adding task
form.addEventListener('submit', addTask)

//Event listener to edit task
taskList.addEventListener('click', taskModify)
