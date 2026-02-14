import { useContext, createContext } from "react"

export const TodoContext = createContext({
    todos: [
        {
            id:1,
            todo: "todo msg",
            completed : false,
        }
    ],
    addTodo : (todo)=>{},
    updateTodo :(id, todo)=>{},
    deleteTodo : (id) =>{},
    toggleComplete :(id)=>{},
})

//creating a new custom hook for acccessing the data through useContext
export const useTodo =()=>{
    return useContext(TodoContext)
}

export const TodoProvider = TodoContext.Provider