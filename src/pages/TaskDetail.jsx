import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'

export default function TaskDetail() {
  const { id } = useParams()
  const [task, setTask] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/todos/${id}`)
      .then(res => res.json())
      .then(data => {
        setTask(data)
        setLoading(false)
      })
  }, [id])

  if (loading) return <p>Loading...</p>
  if (!task) return <p>Not found</p>

  return (
    <div style={{padding:20}}>
      <Link to="/tasks">← Back</Link>
      <h2>{task.title}</h2>
      <p>ID: {task.id}</p>
      <p>Status: <b style={{color: task.completed ? 'green' : 'orange'}}>
        {task.completed ? 'Completed' : 'Pending'}
      </b></p>
    </div>
  )
}
