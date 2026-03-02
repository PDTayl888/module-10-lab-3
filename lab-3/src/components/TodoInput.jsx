const TodoInput = () => {
    const [text, setText] =  useState('');
    const { addTodo } = useContext(TodoContext);
    const { theme, toggleTheme } = useContext(TodoContext);

    return (
        <div>
            <button onClick={toggleTheme}>
                {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
            </button>
        </div>
    )
}

export default TodoInput;