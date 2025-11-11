import { useState } from "react";
import { useStore } from "../store/store"

const TodoList = () => {
    const {todos,addTodo,removeTodo,toggleTodo} = useStore();

    const [inputValue,setInputValue] = useState("");

    const handleAddTodo =()=>{
        if(inputValue.trim()==="") return;

        addTodo({id:Date.now(),text:inputValue,completed:false});

        setInputValue("");
    }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
            <h1 className="text-2xl font-bold mb-4 text-center text-gray-800">To-Do List</h1>

            <div className="flex items-center mb-4">
                <input type="text" value={inputValue} onChange={(e)=>setInputValue(e.target.value)} placeholder="Add Todo"
                className="flex-grow px-4 py-2 border rounded-lg border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                <button onClick={handleAddTodo}
                className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 "
                >Add TODO</button>
            </div>

            <ul className="space-y-3">
                {todos.map((todo)=>(
                    <li key={todo.id}
                    className="flex items-center justify-between bg-gray-50 p-3 rounded-lg shadow-md"
                    >
                        <div className="flex items-center">
                            <input type="checkbox" checked={todo.completed} onChange={()=>toggleTodo(todo.id)}
                            className="mr-2 form-checkbox h-5 w-5 text-blue-600"
                            />
                            <span className={`${todo.completed ? "line-through text-gray-400" : "text-gray-700"}`}>{todo.text}</span>
                        </div>

                        <button onClick={()=>removeTodo(todo.id)} 
                        className=" bg-red-500 px-4 py-2 text-white rounded-lg shadow-md hover:bg-red-600"    
                        >Delete</button>
                        
                    </li>
                ))}
            </ul>

        </div>

        
    </div>
  )
}

export default TodoList