import $ from "jquery";

import {
  deleteTodo,
  toggleTodo,
} from "../features/todo/todoSlice";

import { useDispatch } from "react-redux";

function TodoItem({ todo }) {
  const dispatch = useDispatch();

  const handleDelete = () => {
    $(`#todo-${todo.id}`).fadeOut(500);

    setTimeout(() => {
      dispatch(deleteTodo(todo.id));
    }, 500);
  };

  return (
    <div
      id={`todo-${todo.id}`}
      className="todo-item"
    >
      <span
        className={
          todo.completed
            ? "completed"
            : ""
        }
      >
        {todo.text}
      </span>

      <div className="action-buttons">
        <button
          className="complete-btn"
          onClick={() =>
            dispatch(toggleTodo(todo.id))
          }
        >
          ✓
        </button>

        <button
          className="delete-btn"
          onClick={handleDelete}
        >
          ✕
        </button>
      </div>
    </div>
  );
}

export default TodoItem;