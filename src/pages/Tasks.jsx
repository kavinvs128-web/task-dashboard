import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import TaskCard from '../components/TaskCard'

export default function Tasks() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/todos?_limit=10')
      .then(res => res.json())
      .then(data => {
        setTasks(data)
        setLoading(false)
      })
  }, [])

  return (
    <div style={{padding:20}}>
      <h1>Tasks</h1>

      {loading ? <p>Loading...</p> :
        tasks.map(task => (
          <Link key={task.id} to={`/tasks/${task.id}`}>
            <TaskCard task={task} />
          </Link>
        ))
      }
    </div>
  )
}
