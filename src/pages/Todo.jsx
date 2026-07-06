import React from "react";
import TodoForm from "../components/TodoForm";
import TodoList from "../components/TodoList";

const Todo = () => {
  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-4">
      
      <div className="w-full max-w-3xl bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl p-6 md:p-10">
        
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800">
            ✨ Todo App
          </h1>

          <p className="text-gray-500 mt-2">
            Organize your tasks and stay productive
          </p>
        </div>

        <div className="mb-6">
          <TodoForm />
        </div>

        <div className="bg-gray-50 rounded-2xl p-4 shadow-inner">
          <TodoList />
        </div>

      </div>
    </div>
  );
};

export default Todo;