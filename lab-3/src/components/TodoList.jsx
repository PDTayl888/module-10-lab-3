import { useState, useContext } from "react";

import { TodoContext } from "../contexts/TodoContext.jsx";
import { FilterContext } from "../contexts/FilterContext.jsx";

import TodoItem from "./TodoItem";

const TodoList = () => {
  const { filter, setFilter } = useContext(FilterContext);
  const { todos, clearCompleted } = useContext(TodoContext);

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return todo.activeStatus;
    if (filter === 'completed') return !todo.activeStatus;
    return true;
   });

  return (
    <>
        <div className="filter-buttons">
      <button onClick={() => setFilter("all")}>ALL</button>
      <button onClick={() => setFilter("active")}>ACTIVE</button>
      <button onClick={() => setFilter("completed")}>COMPLETED</button>
    </div>

    <p>TODOS LIST</p>

    <ul>
    {filteredTodos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
    ))}
    </ul>
    <button onClick={clearCompleted}>CLEAR COMPLETED</button>
    </>
  );
};

export default TodoList;
