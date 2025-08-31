class todoList {
    constructor(tasks){
        this.tasks = [];
    }

    addTask(task) {
        this.tasks.push(task);
    }

    removeTask(task) {
        this.tasks = this.tasks.filter(t => t !== task);
    }

    displayTasks(task) {
        console.log(this.tasks);
    }
}

const myTodoList = new todoList();
myTodoList.addTask('Breakfast at 8:00 AM');
myTodoList.addTask('Meeting at 12:00 PM');
myTodoList.displayTasks();

myTodoList.removeTask(0);

myTodoList.displayTasks();




todoList.displayTasks();

// Ustoz bu gptdan togirlangan variyanti pasdagi tepadagi bez gpt ozim yozdm


// class TodoList {
//     constructor() {
//         this.tasks = [];
//     }

//     addTask(task) {
//         this.tasks.push(task);
//     }

//     removeTask(task) {
//         this.tasks = this.tasks.filter(t => t !== task);
//     }

//     displayTasks() {
//         console.log(this.tasks);
//     }
// }

// // Sinov
// const myTodoList = new TodoList();
// myTodoList.addTask('Breakfast at 8:00 AM');
// myTodoList.addTask('Meeting at 12:00 PM');
// myTodoList.displayTasks();

// myTodoList.removeTask('Breakfast at 8:00 AM');

// myTodoList.displayTasks();
