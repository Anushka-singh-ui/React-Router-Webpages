

import React from 'react'
import { useSelector, useDispatch } from "react-redux"
import { removeTodo } from '../features/todo/todoSlice'

function Todos() {
  const todos = useSelector(state => state.todo.todos)
  const dispatch = useDispatch()

  return (
    <>
   

    <div className="w-full max-w-xl mt-6">
      <h2 className="text-center mb-4 text-lg">Todos</h2>

      {todos.map((todo) => (
        <div
          key={todo.id}
          className="flex justify-between items-center bg-gray-900 px-4 py-3 rounded-lg mb-3"
        >
          <span>{todo.text}</span>

          <button
            onClick={() => dispatch(removeTodo(todo.id))}
            className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded"
          >
            🗑
          </button>
        </div>
      ))}
    </div>
    </>
  )
}
export default Todos;