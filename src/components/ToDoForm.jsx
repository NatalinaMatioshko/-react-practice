import React, { useState } from "react";

const ToDoForm = ({ addToDo }) => {
  const [title, setTitle] = useState("");

  const formHandler = (e) => {
    e.preventDefault();
    // console.log(title);
    const newToDo = { title, id: Math.random(), completed: false };
    addToDo(newToDo);
  };
  return (
    <form onSubmit={formHandler}>
      <input
        type="text"
        onChange={(e) => setTitle(e.target.value)}
        value={title}
      />
      <button type="submit">Add</button>
    </form>
  );
};

export default ToDoForm;
