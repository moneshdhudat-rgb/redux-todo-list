import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addTodo } from "../features/todo/todoSlice";
import TodoItem from "./TodoItem";
import LanguageSelector from "./LanguageSelector";

const translations = {
  en: {
    title: "📝 Todo List",
    add: "➕ Add Task",
    placeholder: "Enter task...",
    empty: "No tasks available",
  },

  hi: {
    title: "📝 कार्य सूची",
    add: "➕ कार्य जोड़ें",
    placeholder: "कार्य लिखें...",
    empty: "कोई कार्य उपलब्ध नहीं",
  },

  mr: {
    title: "📝 कामांची यादी",
    add: "➕ काम जोडा",
    placeholder: "काम लिहा...",
    empty: "कोणतेही काम उपलब्ध नाही",
  },
};

function Todo() {
  const [task, setTask] = useState("");

  const dispatch = useDispatch();

  const todos = useSelector(
    (state) => state.todo.todos
  );

  const language = useSelector(
    (state) => state.language.currentLanguage
  );

  const t = translations[language];

  const handleAdd = () => {
    if (task.trim() === "") return;

    dispatch(addTodo(task));
    setTask("");
  };

  return (
    <div className="todo-container">
      <LanguageSelector />

      <h1>{t.title}</h1>

      <div className="input-section">
        <input
          type="text"
          value={task}
          placeholder={t.placeholder}
          onChange={(e) => setTask(e.target.value)}
        />

        <button onClick={handleAdd}>
          {t.add}
        </button>
      </div>

      <div className="todo-list">
        {todos.length === 0 ? (
          <p className="empty-message">
            {t.empty}
          </p>
        ) : (
          todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default Todo;