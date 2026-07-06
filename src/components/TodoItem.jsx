import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { removeTodo, updateTodo } from "../store/features/TodoSlice";

const TodoItem = ({ todo }) => {
  const dispatch = useDispatch();

  const [isEditing, setIsEditing] = useState(false);
  const [newTitle, setNewTitle] = useState(todo.title);

  const handleUpdate = () => {
    dispatch(
      updateTodo({
        id: todo.id,
        title: newTitle,
      })
    );

    setIsEditing(false);
  };

  return (
    <div className="flex items-center justify-between bg-white p-4 rounded-xl shadow-md mb-3">
      {isEditing ? (
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          className="border p-2 rounded-lg flex-1 mr-3"
        />
      ) : (
        <p className="font-medium flex-1">{todo.title}</p>
      )}

      <div className="flex gap-2">
        {isEditing ? (
          <button
            onClick={handleUpdate}
            className="bg-green-500 text-white px-3 py-2 rounded-lg"
          >
            Save
          </button>
        ) : (
          <button
            onClick={() => setIsEditing(true)}
            className="bg-blue-500 text-white px-3 py-2 rounded-lg"
          >
            Edit
          </button>
        )}

        <button
          onClick={() => dispatch(removeTodo(todo.id))}
          className="bg-red-500 text-white px-3 py-2 rounded-lg"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TodoItem;