const todoArr = [{ 
        name: 'make dinner',
        dueDate: '2022-12-20'
    }, {
        name: "play with cat",
        dueDate: '2022-12-21'  
    }
];
const todoList = document.querySelector(".todoList"); 
var currentIndex=0;
function addTodo() {
    const inputNameElement = document.querySelector(".js-name-input");
    const name = inputNameElement.value;
    const inputDateElement = document.querySelector(".js-date-input");
    const dueDate = inputDateElement.value;
    todoArr.push({name, dueDate});
    inputNameElement.value = "";
    inputDateElement.value = null;

    renderTodoList();
}

function renderTodoList() {
    let todoListHTML = "";
    // for(let i=0; i < todoArr.length; i++) {
    //     const todoObject = todoArr[i];
    //     const {name, dueDate} = todoObject;
    //     const html = `<div> ${name} </div>
    //     <div> ${dueDate} </div>
    //     <button class="delete-btn" onclick="
    //         todoArr.splice(${i},1);
    //         renderTodoList();
    //     ">Delete</button>`;
    //     todoListHTML += html;
    // }
    todoArr.forEach(function(todoObject, index) {
        const {name, dueDate} = todoObject;
        const html = `<div> ${name} </div>
            <div> ${dueDate} </div>
            <button class="delete-btn" onclick="
                todoArr.splice(${index},1);
                renderTodoList();
            ">Delete</button>`;
        todoListHTML += html;
    })
    todoList.innerHTML = todoListHTML;
}


//added a new feature here
//added new here
//hihi, whatsup hehe-feature