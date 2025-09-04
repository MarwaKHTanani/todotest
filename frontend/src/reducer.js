
export const todosReducer=(state,action)=>{
    switch(action.type){
        case 'GET':
            return action.payload;
        case 'ADD':
            return [...state,action.payload]
        case 'TOGGLE':
            return state.map(todo=>todo.id ===action.payload? {...todo,done:!todo.done}:todo)
        case 'DELETE':
            return state.filter(todo=>todo.id!== action.payload)
        default:
            return state
    }
}

