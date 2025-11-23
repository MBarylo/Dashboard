import React, { useState, useEffect } from 'react'
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd'
import { motion, AnimatePresence } from 'framer-motion'
import './todo.css'

const Todo = () => {
  const [task, setTask] = useState('')
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('tasks')
    return saved ? JSON.parse(saved) : []
  })
  const [edit, setEdit] = useState(null)
  const [editText, setEditText] = useState('')

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])

  const addTask = (e) => {
    e.preventDefault()
    if (!task.trim()) return

    const newTask = {
      id: Date.now(),
      text: task,
      completed: false,
    }

    setTasks([...tasks, newTask])
    setTask('')
  }

  const completeTodo = (id) => {
    setTasks(
      tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    )
  }

  const deleteTodo = (id) => {
    setTasks(tasks.filter((t) => t.id !== id))
  }

  const editTodo = (id, text) => {
    const t = tasks.find((x) => x.id === id)
    if (!t) return
    setEdit(id)
    setEditText(t.text)
  }

  const saveTodo = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id
          ? {
              ...t,
              text: editText,
            }
          : t
      )
    )
    setEdit(null)
    setEditText('')
  }

  const getSortedTasks = () => {
    let filtered = [...tasks]

    // // 2. Фільтрація за Completed
    // if (sortComplete !== 'All') {
    //   if (sortComplete === 'Completed') {
    //     filtered = filtered.filter((t) => t.completed)
    //   } else if (sortComplete === 'Not Completed') {
    //     filtered = filtered.filter((t) => !t.completed)
    //   }
    // }

    return filtered
  }

  const completedTasks = tasks.filter((t) => t.completed).length
  const totalCount = tasks.length
  const percent =
    totalCount > 0 ? Math.round((completedTasks / totalCount) * 100) : 0

  const onDragEnd = (result) => {
    if (!result.destination) return

    const items = Array.from(tasks)
    const [reorderedItem] = items.splice(result.source.index, 1)
    items.splice(result.destination.index, 0, reorderedItem)

    setTasks(items)
  }

  return (
    // Використовуємо 'appCard' + 'todo' (без styles.)
    <div className="appCard todo">
      <div className="todoWrapper">
        <h1 className="title">✅ Todo List</h1>

        <form onSubmit={addTask} className="form">
          <input
            placeholder="Enter task..."
            type="text"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            className="input"
          />
          <button type="submit" className="addButton">
            Add
          </button>
        </form>

        <div className="stats">
          <p>Tasks: {totalCount}</p>
          <p>Completed: {completedTasks}</p>
          <div className="progressWrapper">
            <div className="progressBar">
              <div
                className="progressFill"
                style={{ width: `${percent}%` }}
              ></div>
            </div>
            <span className="progressText">{percent}%</span>
          </div>
        </div>

        {/* список задач */}
        <DragDropContext onDragEnd={onDragEnd}>
          <Droppable droppableId="tasks">
            {(provided) => (
              <ul
                className="list"
                {...provided.droppableProps}
                ref={provided.innerRef}
              >
                <AnimatePresence>
                  {getSortedTasks().map((t, index) => (
                    <Draggable
                      key={t.id}
                      draggableId={t.id.toString()}
                      index={index}
                    >
                      {(provided) => (
                        <motion.li
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          className="item"
                        >
                          {edit === t.id ? (
                            <div className="editRow">
                              <input
                                value={editText}
                                onChange={(e) => setEditText(e.target.value)}
                                className="input"
                              />

                              <button
                                onClick={() => saveTodo(t.id)}
                                className="saveButton"
                              >
                                Save
                              </button>
                              <button
                                onClick={() => setEdit(null)}
                                className="cancelButton"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <div className="viewRow">
                              <span
                                onClick={() => completeTodo(t.id)}
                                className={`text ${
                                  t.completed ? 'completed' : ''
                                }`}
                              >
                                {t.text}
                              </span>

                              <div className="buttonGroup">
                                <button
                                  onClick={() => editTodo(t.id, t.text)}
                                  className="editButton"
                                >
                                  Edit
                                </button>
                                <button
                                  onClick={() => deleteTodo(t.id)}
                                  className="deleteButton"
                                >
                                  ✖
                                </button>
                              </div>
                            </div>
                          )}
                        </motion.li>
                      )}
                    </Draggable>
                  ))}
                </AnimatePresence>
                {provided.placeholder}
              </ul>
            )}
          </Droppable>
        </DragDropContext>
      </div>
    </div>
  )
}

export default Todo
