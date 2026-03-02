import { useState, useContext } from "react";
import { TodoContext } from '../contexts/TodoContext';
import { ThemeContext } from '../contexts/ThemeContext';

const TodoInput = () => {
    const [text, setText] =  useState('');
    const { addTodo } = useContext(TodoContext);
    const { theme, toggleTheme } = useContext(TodoContext);

    return (
        <div>
            <button onClick={toggleTheme}>
                {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
            </button>

            <form onSubmit="addTodo()">
                <input type="text"
                value={text}
                onChange={(e) => setText(e.target.value)} 
                placeholder="What needs to be done?"/>
                <button type="submit"></button>
            </form>

        </div>
    )
}

export default TodoInput;