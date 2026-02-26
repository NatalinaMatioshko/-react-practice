import { useEffect, useState } from "react";

import "./App.css";
import ToDo from "./components/toDo";
import ToDoForm from "./components/ToDoForm";

function App() {
  const [todos, setTodos] = useState([]);

  const getTodos = () => {
    fetch("https://jsonplaceholder.typicode.com/todos?_limit=10")
      .then((response) => response.json())
      .then((todos) => setTodos(todos));
  };

  useEffect(() => {
    // getTodos();
  }, []);

  const addToDo = (todo) => {
    setTodos((prev) => [todo, ...prev]);
    console.log(todos.length);
  };

  const editToDo = (id) => {
    setTodos((prev) => {
      return prev.map((el) => {
        if (el.id === id) {
          ({ ...el, completed: !el.completed });
        } else {
          el;
        }
      });
    });
  };

  return (
    <>
      <h1>REACT</h1>
      <ToDoForm addToDo={addToDo} />
      <ul>
        {todos.map((item) => (
          <li key={item.id}>
            <ToDo
              id={item.id}
              title={item.title}
              completed={item.completed}
              editToDo={editToDo}
            />
          </li>
        ))}
      </ul>
    </>
  );
}

export default App;
