// Write your code here
import './index.css'

const TodoItem = ({todoDetails, onDeleteTodo}) => {
  const {id, title} = todoDetails

  const handleDelete = () => {
    onDeleteTodo(id)
  }

  return (
    <li className="todo-item">
      <p className="todo-title">{title}</p>
      <button className="delete-btn" onClick={handleDelete}>
        Delete
      </button>
    </li>
  )
}

export default TodoItem
