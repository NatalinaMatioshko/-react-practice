import React from "react";

const ToDo = ({ id, title, completed, editToDo }) => {
  return (
    <>
      <div onClick={() => editToDo({ id })}>
        <input type="checkbox" onChange={() => {}} checked={completed} />
        <span>{title}</span>
      </div>
    </>
  );
};

export default ToDo;
