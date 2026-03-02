import { useState, useContext } from "react";
import { TodoContext } from "../contexts/TodoContext.jsx";


const TodoItem = ({ todo }) => {
  const { toggleTodo, deleteTodo, editTodo } = useContext(TodoContext);

  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(todo.text);

  const handleSave = () => {
    editTodo(todo.id, newText);
    setIsEditing(false);
  }

  return (
    <li>
      <input
        type="checkbox"
        checked={!todo.activeStatus}
        onChange={() => toggleTodo(todo.id)}
      />

      {isEditing ? (
        <>
          <input
            type="text"
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
          />
          <button onClick={handleSave}>SAVE</button>
        </>
      ) : (
        <>
          <span>{todo.text}</span>
          <button onClick={() => setIsEditing(true)}>EDIT</button>
          <button onClick={() => deleteTodo(todo.id)}>DELETE</button>
        </>
      )}
    </li>
  );
};

export default TodoItem;
