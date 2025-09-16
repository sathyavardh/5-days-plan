import { useState } from "react";
import "./App.css";
import NewTodo from "./components/NewTodo";
import Todos from "./components/Todos";
import Todo from "./models/todo";

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);

  const addToDoHandler = (todoText: string) => {
    const newTodo = new Todo(todoText);
    setTodos((prevTodo) => {
      return prevTodo.concat(newTodo);
    });
    console.log(todos);
  };

  const removeToDoHandle = (todoId: string) => {
    setTodos((prevTodo) => {
      return prevTodo.filter((todo) => todo.id !== todoId);
    });
  };

  return (
    <>
      <div>
        <NewTodo onAddTodo={addToDoHandler} />
        <Todos items={todos} onRemoveTodo={removeToDoHandle} />
      </div>
    </>
  );
}

export default App;
