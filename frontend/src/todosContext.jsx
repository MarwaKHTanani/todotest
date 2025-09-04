import React from "react";
import { createContext, useReducer,useEffect } from "react";
import { todosReducer } from "./reducer";

export const TodosContext = createContext()
export const  TodosProvider=({children})=>{
  const [todos,dispatch]=useReducer(todosReducer,[])


  useEffect(()=>{
    fetch('http://localhost:3000/todos')
    .then(res=>res.json())
    .then(data=>dispatch({type:'GET',payload:data}))
    .catch(err=>console.error(err))
  },[])

  const addTodo=(title,text,done=false)=>{
    fetch('http://localhost:3000/todos',{
    
      method:'POST',
      headers:{
        'Content-Type':'application/json'
      },
      body:JSON.stringify({title,text,done})
    })
    .then(res=>res.json())
    .then(data=>dispatch({type:'ADD',payload:data}))
    .catch(err=>console.error(err))

  }
  const toggleTodo=(id)=>{
    fetch(`http://localhost:3000/todos/${id}`,{
      method:'PUT'
    })
    .then(()=>
      dispatch({type:'TOGGLE',payload:id})

    )
    .catch(err=>console.error(err))
  }

  const deleteTodo=(id)=>{
    fetch(`http://localhost:3000/todos/${id}`,{
      method:'DELETE'
    })
    .then(()=>
          dispatch({type:'DELETE',payload:id})
    )
    .catch(err=>console.error(err))
  }
  return(
<TodosContext.Provider value={{todos,addTodo,toggleTodo,deleteTodo}}>
  {children}
</TodosContext.Provider>
  )
}
