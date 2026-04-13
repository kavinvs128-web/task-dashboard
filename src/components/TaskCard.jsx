export default function TaskCard({ task }) {
  return (
    <div style={{border:'1px solid #ddd', padding:10, margin:10}}>
      <input type="checkbox" checked={task.completed} readOnly />
      <h3>{task.title}</h3>
      <p style={{color: task.completed ? 'green' : 'orange'}}>
        {task.completed ? 'Completed' : 'Pending'}
      </p>
    </div>
  )
}
