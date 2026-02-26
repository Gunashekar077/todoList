import './index.css'

const TaskItem = props => {
  const {value,Delete} = props
  const {id,title} = value

  const deleteEach = () => {
    Delete(id)
  }

  return (
    <div className="task-item">
      <p className="task-name">{title}</p>
      <div className="btn-container">
        <button className="delete-btn" onClick={deleteEach}>
          Delete
        </button>
      </div>
    </div>
  )
}

export default TaskItem
