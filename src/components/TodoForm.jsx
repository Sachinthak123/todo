import React, { useState } from "react";
import { addTodo } from "../store/features/TodoSlice";
import { useDispatch } from "react-redux";

const TodoForm = () => {
  const [title, setTitle] = useState("");

  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim() === "") return;
    dispatch(
      addTodo({
        id: Date.now(),
        title,
      }),
    );

    setTitle("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3">
      <input
        type="text"
        placeholder="Enter Todo..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="border p-3 rounded-lg flex-1"
      />

      <button type="submit" className="bg-blue-500 text-white px-5 rounded-lg">
        Add
      </button>
    </form>
  );
};

export default TodoForm;
