import React, { useState,useContext } from 'react'
import { TodosContext } from '../src/todosContext'

function TodoForm({}) {
  const{addTodo}=useContext(TodosContext) 
    const [title,setTitle]=useState('')
    const [text,setText]=useState('')

    const handelSubmit=(e)=>{
        e.preventDefault()
        if(title.trim==='' || text.trim==='')return
        addTodo(title,text)
        setText('')
        setTitle('')
    }

  return (
    <div>
        <form onSubmit={handelSubmit}>
            <label htmlFor='title'>Title</label>
            <input 
            id='title'
            type='text'
            placeholder='Title'
            value={title}
            onChange={(e)=> setTitle(e.target.value)}
            >
            </input>
            <label htmlFor='text'>Text</label>
            <input 
            id='text'
            type='text' 
            placeholder='Text'
            value={text}
            onChange={(e)=> setText(e.target.value)}
            >
            </input>
            <button type='submit'>Add</button>

        </form>
    </div>
  )
}

export default TodoForm