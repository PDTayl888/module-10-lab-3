import { useState } from 'react'
import { TodoProvider } from './contexts/TodoContext.jsx';
import { FilterProvider } from './contexts/FilterContext.jsx';
import { ThemeProvider } from './contexts/ThemeContext.jsx';
import AppContent from './components/AppContent';


import './App.css'

function App() {

  return (
    <>
<ThemeProvider>
  <FilterProvider>
    <TodoProvider>
      <AppContent></AppContent>
    </TodoProvider>
  </FilterProvider>
</ThemeProvider>
    </>
  )
}

export default App
