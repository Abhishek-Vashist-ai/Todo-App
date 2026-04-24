import { useState } from "react";

const initialTodos=[
  {id:1 , text: "Buy groceries", completed: false },
  {id:2 , text: "Study React", completed: false },
  {id:3 , text: "Go for a walk", completed: true }
]

function App(){
  const [todos, setTodos]= useState(initialTodos)
  const [inputText, setInputText]= useState("")

  function handleAdd(){
    const newTodo={
      id : Date.now(),
      text: inputText,
      completed: false,
    }
    setTodos([...todos, newTodo])
    setInputText("")
  }
  function handleDelete(id) {
    setTodos(todos.filter((todo) => todo.id !==id))
  }
  return (
  <div>
    <h1>Todo App</h1>
    <input value={inputText}
    onChange={(e)=> setInputText(e.target.value)}
    placeholder="Enter a task..." />
    <button onClick={handleAdd}>ADD</button>
    <ul>
      {
        todos.map((todo)=>(
          <li key={todo.id}>{todo.text} 
           <button onClick={() => handleDelete(todo.id)}>Delete</button>
           </li>
        ))
      }
    </ul>
  </div>
  )
}

export default App;