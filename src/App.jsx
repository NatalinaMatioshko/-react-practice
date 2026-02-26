import { useState } from "react";
import "./App.css";
import ToDo from "./components/toDo";

function App() {
  const [toDoes, setToDoes] = useState([
    {
      userId: 1,
      id: 1,
      title: "delectus aut autem",
      completed: true,
    },
  ]);

  const url = "https://jsonplaceholder.typicode.com/todos/1";
  const getToDoes = () => {
    fetch({ url })
      .then((response) => response.json())
      .then((json) => console.log(json));
  };
  getToDoes();
  return (
    <>
      <h1>REACT</h1>
      <ul>
        {toDoes.map((item) => (
          <li key={item.id}>
            <ToDo id={item.id} title={item.title} completed={item.completed} />
          </li>
        ))}
      </ul>
    </>
  );
}

export default App;
