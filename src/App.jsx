import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([])
  const [task, setTask] = useState('')
  const [editId, setEditId] = useState(null)

  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem('tasks'))
    if (savedTasks) {
      setTasks(savedTasks)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])

  const addTask = () => {
    if (task.trim() === '') return

    if (editId) {
      setTasks(
        tasks.map((t) =>
          t.id === editId? {...t, text: task } : t
        )
      )
      setEditId(null)
    } else {
      setTasks([...tasks, { id: Date.now(), text: task, completed: false }])
    }
    setTask('')
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id!== id))
  }

  const toggleComplete = (id) => {
    setTasks(tasks.map(task =>
      task.id === id? {...task, completed:!task.completed } : task
    ))
  }

  const startEdit = (id, text) => {
    setEditId(id)
    setTask(text)
  }

  return (
    <div className="app">
      <h1>TFI SIP - Task 4: Todo List</h1>
      
      <div className="input-section">
        <input 
          type="text" 
          value={task}
          onChange={(e) => setTask(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addTask()}
          placeholder="Add a new task..."
        />
        <button onClick={addTask}>{editId? 'Update' : 'Add'}</button>
      </div>

      <div className="task-list">
        {tasks.length === 0? (
          <p className="empty">No tasks yet. Add one above!</p>
        ) : (
          tasks.map(task => (
            <div key={task.id} className={`task ${task.completed? 'completed' : ''}`}>
              <input 
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleComplete(task.id)}
              />
              <span className="task-text">{task.text}</span>
              <button onClick={() => startEdit(task.id, task.text)} className="edit-btn">Edit</button>
              <button onClick={() => deleteTask(task.id)} className="delete-btn">Delete</button>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default App