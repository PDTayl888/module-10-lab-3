import { useContext } from "react";
import { ThemeContext } from '../contexts/ThemeContext.jsx';
import TodoInput from "./TodoInput";
import TodoList from "./TodoList";

const AppContent = () => {

    const { theme } = useContext(ThemeContext);
    return (
        <div className={`app-${theme}`}>
            <h1>TODO APP</h1>
             <TodoInput></TodoInput>
             <TodoList></TodoList>
        </div>
    );
};

export default AppContent;