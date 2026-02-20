import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { removeTodo, updateTodo } from '../features/todo/todoSlice'

function Todos() {
  const todos = useSelector(state => state.todos)
  const dispatch = useDispatch()

  const [editingId, setEditingId] = useState(null)
  const [editedText, setEditedText] = useState("")

  const startEditing = (todo) => {
    setEditingId(todo.id)
    setEditedText(todo.text)
  }

  const saveEdit = (id) => {
    dispatch(updateTodo({ id, newText: editedText }))
    setEditingId(null)
    setEditedText("")
  }

  const cancelEdit = () => {
    setEditingId(null)
    setEditedText("")
  }

  return (
    <div className="mt-6 max-w-xl mx-auto">
      <h2 className="text-gray-200 text-lg font-semibold mb-3">
        Your Todos
      </h2>

      {todos.length === 0 ? (
        <p className="text-gray-500 italic">
          No todos yet. Start by adding one.
        </p>
      ) : (
        <ul className="space-y-3">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="flex items-center justify-between bg-gray-800 border border-gray-700 rounded px-4 py-2"
            >
              {editingId === todo.id ? (
                <input
                  value={editedText}
                  onChange={(e) => setEditedText(e.target.value)}
                  className="flex-1 mr-2 bg-gray-700 text-gray-100 px-2 py-1 rounded outline-none"
                  autoFocus
                />
              ) : (
                <span className="text-gray-100 text-base flex-1 text-left">
                  {todo.text}
                </span>
              )}

              <div className="flex gap-2 ml-2">
                {editingId === todo.id ? (
                  <>
                    <button
                      onClick={() => saveEdit(todo.id)}
                      className="text-sm bg-indigo-600 px-3 py-1 rounded text-white"
                    >
                      Save
                    </button>
                    <button
                      onClick={cancelEdit}
                      className="text-sm bg-gray-600 px-3 py-1 rounded text-white"
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => startEditing(todo)}
                      className="text-sm bg-gray-700 px-3 py-1 rounded text-gray-200"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => dispatch(removeTodo(todo.id))}
                      className="text-sm bg-gray-700 px-3 py-1 rounded hover:bg-red-600 text-gray-200"
                    >
                      ✕
                    </button>
                  </>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default Todos