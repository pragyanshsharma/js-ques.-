/*
  Implement a class `Todo` having below methods
    - add(todo): adds todo to list of todos
    - remove(indexOfTodo): remove todo from list of todos
    - update(index, updatedTodo): update todo at given index
    - getAll: returns all todos
    - get(indexOfTodo): returns todo at given index
    - clear: deletes all todos

  Once you've implemented the logic, test your code by running
*/

class Todo {                          // defines a blueprint for creating Todo objects
    constructor() {                    //constructor() runs automatically when you create a new Todo object.
      this.todos = [];               //this is where all to-dos are stored.
    }
  
    add(todo) {                        //This method adds a new task to the list
      this.todos.push(todo);
    }
   /*
     Removes one item from the array using .splice()
     But first checks if the given index exists (so it doesn’t break your code)
   */
    remove(indexOfTodo) {              //This method removes a task at a specific index
      if (indexOfTodo >= 0 && indexOfTodo < this.todos.length) {
        this.todos.splice(indexOfTodo, 1);
      }
    }
    update(index, updatedTodo) {           //This replaces the todo at a given index with a new one.
      if (index >= 0 && index < this.todos.length) {
        this.todos[index] = updatedTodo;
      }
    }
      
    getAll() {                 //Returns the entire list.
      return this.todos;
    }
    /*
    If the index exists → return that todo
    Else → return null 
    */
    get(indexOfTodo) {
      if (indexOfTodo >= 0 && indexOfTodo < this.todos.length) {
        return this.todos[indexOfTodo];
      }
      return null;
    }
  
    clear() {                         //Removes everything from the list.
      this.todos = [];
    }
  }
  
  module.exports = Todo;
  