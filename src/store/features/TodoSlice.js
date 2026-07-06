import { createSlice } from "@reduxjs/toolkit";

const getTodosFromLocalStorage = () => {
  const todos = localStorage.getItem("todos");
  return todos ? JSON.parse(todos) : [];
};

export const TodoSlice = createSlice({
  name: "todo",
  initialState: {
    todos: getTodosFromLocalStorage(),
  },
  reducers: {
    addTodo: (state, action) => {
      state.todos.push(action.payload);
      localStorage.setItem("todos", JSON.stringify(state.todos));
    },

    removeTodo: (state, action) => {
      state.todos = state.todos.filter(
        (todo) => todo.id !== action.payload
      );
      localStorage.setItem("todos", JSON.stringify(state.todos));
    },

    updateTodo: (state, action) => {
      const { id, title } = action.payload;

      const existingTodo = state.todos.find(
        (todo) => todo.id === id
      );

      if (existingTodo) {
        existingTodo.title = title;
      }

      localStorage.setItem("todos", JSON.stringify(state.todos));
    },
  },
});

export const { addTodo, removeTodo, updateTodo } = TodoSlice.actions;

export default TodoSlice.reducer;