import { createContext, useState, useEffect, Children } from "react";



export const TodoContext = createContext();

const TodoProvider = ({ children }) => {
    const [todos, setTodos] = useState([]);
}

const addTodo = (text) => {
    setTodos([...todos, {id: Date.now(), text, activeStatus: true  }])
}

const toggleTodo = (id) = {
    setTodos()
}

const deleteTodo = () => {

}

const editTodo = () => {

}

const clearCompleted = () => {
     
}

return (
    <TodoContext.Provider value{{
        todos,
        addTodo,
        toggleTodo,
        deleteTodo,
        editTodo,
        clearCompleted
    }}>
    {children}
    </TodoContext.Provider>
)