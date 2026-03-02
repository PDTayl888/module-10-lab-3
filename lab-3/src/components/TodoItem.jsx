import { TodoContext } from "../contexts/TodoContext";



const TodoItem = ({ todo }) => {

    const { toggleTodo, deleteTodo, editTodo } = useContext(TodoContext);


    const [isEditing, setIsEditing] = useState(false);
    const [newText, setNewText] = useState(todo.text);

  return (
    <li>
      <input
        type="checkbox"
        checked={!todo.activeStatus}
        onChange={() => toggleTodo(todo.id)}
      />
    </li>

    {isEditing ? (
        <input
        type="text"
        value={newText}
        onChange={(e) => setNewText(e.target.value)}/>
        <button onClick={handleSave} >SAVE</button>
    ) : (
        <span>{todo.text}</span>
        <button onClick={( => setIsEditing(true))}>EDIT</button>
        <button onClick={( => deleteTodo(todo.id))}>DELETE</button>

    )}
  
};
