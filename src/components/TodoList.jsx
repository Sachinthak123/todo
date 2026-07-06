import React from "react";
import { useSelector } from "react-redux";
import TodoItem from "./TodoItem";

const TodoList = () => {
  const todos = useSelector((state) => state.todo.todos);

  return (
   <>
      {todos.length > 0 ? (
        todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))
      ) : (
        <p className="text-center text-gray-500">
          No Todos Found
        </p>
      )}
    </>
  );
};

export default TodoList;
