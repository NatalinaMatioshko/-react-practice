import React from "react";

const ToDo = ({ id, title, completed }) => {
  return (
    <>
      <div>
        <input type="checkbox" checked={completed} />
        <span>{title}</span>
      </div>
    </>
  );
};

export default ToDo;
