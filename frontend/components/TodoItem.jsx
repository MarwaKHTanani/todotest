import React from 'react'
import { TodosContext } from '../src/todosContext'
import { useContext } from 'react'

function TodoItem({todo}) {
  const {toggleTodo, deleteTodo} = useContext(TodosContext)
  return (
    <div>
        <input
        type='checkbox'
        checked={todo.done}
        onChange={()=> toggleTodo(todo.id)}
        >
        </input>
        <div 
        style={todo.done ? {textDecoration:'line-through'} : {} }
        >
            <h4>{todo.title}</h4>
            <p>{todo.text}</p>
        </div>
        <button onClick={()=> deleteTodo(todo.id)}>Delete</button>

    </div>
  )

}

export default TodoItem