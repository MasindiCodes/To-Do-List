const input = document.getElementById("input");
const button1 = document.getElementById("add");
const todolist = document.getElementById("ToDoList");

button1.addEventListener("click", () => {
    const todoText = input.value.trim();
    if(todoText !== "") {
        const listItem = document.createElement('li');

        const contentContainer = document.createElement('div');
        const todoSpan = document.createElement('span');
        todoSpan.textContent = todoText;

        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Delete';
        deleteButton.addEventListener('click', () => {
            listItem.remove();
        });

        contentContainer.appendChild(todoSpan);
        contentContainer.appendChild(deleteButton);
        listItem.appendChild(contentContainer);
        todolist.appendChild(listItem);

        input.value = '';
    }
});