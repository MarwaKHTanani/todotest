import React,{useContext, useReducer, useState} from 'react'
import TodoForm from '../components/TodoForm'
import TodoItem from '../components/TodoItem'
import { useEffect } from 'react'
import { todosReducer } from './reducer'
import { TodosContext } from './todosContext'


function App() {

const {todos}=useContext(TodosContext)


  return (
    <div>
  <TodoForm></TodoForm>
  {todos.map((todo)=>(
    <TodoItem
      key={todo.id}
      todo={todo}
      >
    </TodoItem>

    
  ))
}
  </div>
  )
}

export default App
