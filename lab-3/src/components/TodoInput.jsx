import { useState, useContext } from "react";
import { TodoContext } from '../contexts/TodoContext';
import { ThemeContext } from '../contexts/ThemeContext';

const TodoInput = () => {
    const [text, setText] =  useState('');
    const { addTodo } = useContext(TodoContext);
    const { theme, toggleTheme } = useContext(ThemeContext);

const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
        addTodo(text);
        setText('');
    }
};

    return (
        <div>
            <button onClick={toggleTheme}>
                {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
            </button>

            <form onSubmit={handleSubmit}>
                <input type="text"
                value={text}
                onChange={(e) => setText(e.target.value)} 
                placeholder="What needs to be done?"/>
                <button type="submit">ADD</button>
            </form>

        </div>
    )
}

export default TodoInput;