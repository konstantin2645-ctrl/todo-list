const input = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const list = document.getElementById('taskList');

function addTask(){
    const text = input.value.trim();
    if (text==='') return;
    const li = document.createElement('li');
    const span = document.createElement('span');
    span.textContent = text;
    span.addEventListener ('click', function () {
        li.classList.toggle('done');
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Удалить';
    deleteBtn.className = 'delete-btn';
    deleteBtn.addEventListener('click', function() {
        li.remove();
    });

    li.appendChild(span);
    li.appendChild(deleteBtn);
    list.appendChild(li);
    input.value = '';
}

addBtn.addEventListener('click', addTask);

input.addEventListener('keydown', function(e){
if (e.key === 'Enter') addTask();
});
