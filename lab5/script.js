const { useState, useEffect } = React;

/* ---------- Форма добавления задачи ---------- */
function AddTaskForm({ onAdd }) {
  const [title, setTitle] = useState('');

  function addTask() {
    if (title.trim() === '') {
      return;
    }
    onAdd(title.trim());
    setTitle('');
  }

  function handleKeyDown(event) {
    if (event.key === 'Enter') {
      addTask();
    }
  }

  return (
    <div className="add-form">
      <input
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Введите новую задачу"
      />
      <button className="button" onClick={addTask}>Добавить</button>
    </div>
  );
}

/* ---------- Фильтр по выполненности ---------- */
function Filter({ showDone, showActive, onDoneChange, onActiveChange }) {
  return (
    <div className="filters">
      <label>
        <input
          type="checkbox"
          checked={showDone}
          onChange={(event) => onDoneChange(event.target.checked)}
        />
        Показать выполненные задачи
      </label>
      <label>
        <input
          type="checkbox"
          checked={showActive}
          onChange={(event) => onActiveChange(event.target.checked)}
        />
        Показать невыполненные задачи
      </label>
    </div>
  );
}

/* ---------- Одна задача ---------- */
function Task({ task, onDelete, onChange, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(task.title);

  function save() {
    if (title.trim() !== '') {
      onEdit(task.id, title.trim());
      setEditing(false);
    }
  }

  return (
    <div className={task.done ? 'task task--done' : 'task'}>
      <input
        type="checkbox"
        checked={task.done}
        onChange={() => onChange(task.id)}
      />
      {editing ? (
        <input
          className="edit-input"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
      ) : (
        <span className="task__title">{task.title}</span>
      )}
      {editing ? (
        <button className="button button--save" onClick={save}>Сохранить</button>
      ) : (
        <button className="button button--edit" onClick={() => setEditing(true)}>Изменить</button>
      )}
      <button className="button button--delete" onClick={() => onDelete(task.id)}>Удалить</button>
    </div>
  );
}

/* ---------- Список задач ---------- */
function TaskList({ tasks, onDelete, onChange, onEdit }) {
  if (tasks.length === 0) {
    return <p className="empty">Здесь пока нет задач.</p>;
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <Task
          key={task.id}
          task={task}
          onDelete={onDelete}
          onChange={onChange}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
}

/* ---------- Приложение ---------- */
function App() {
  const [tasks, setTasks] = useState(function () {
    const saved = localStorage.getItem('tasks');
    return saved ? JSON.parse(saved) : [
      { id: 1, title: 'Спланировать день', done: false },
      { id: 2, title: 'Завершить проект', done: true }
    ];
  });
  const [showDone, setShowDone] = useState(true);
  const [showActive, setShowActive] = useState(true);

  // сохраняем задачи при каждом изменении
  useEffect(function () {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  function addTask(title) {
    setTasks([...tasks, { id: Date.now(), title: title, done: false }]);
  }

  function deleteTask(id) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  function changeTask(id) {
    setTasks(tasks.map((task) => {
      if (task.id === id) {
        return { ...task, done: !task.done };
      }
      return task;
    }));
  }

  function editTask(id, title) {
    setTasks(tasks.map((task) => {
      if (task.id === id) {
        return { ...task, title: title };
      }
      return task;
    }));
  }

  const visibleTasks = tasks.filter((task) => {
    if (task.done && showDone) return true;
    if (!task.done && showActive) return true;
    return false;
  });

  return (
    <main className="container">
      <header className="header">
        <p className="logo">ПРОДУКТИВНОСТЬ</p>
        <h1>Мои задачи</h1>
        <p className="subtitle">Держите день организованным.</p>
      </header>
      <section className="panel">
        <AddTaskForm onAdd={addTask} />
        <Filter
          showDone={showDone}
          showActive={showActive}
          onDoneChange={setShowDone}
          onActiveChange={setShowActive}
        />
        <TaskList
          tasks={visibleTasks}
          onDelete={deleteTask}
          onChange={changeTask}
          onEdit={editTask}
        />
        <p className="count">
          Всего задач: {tasks.length} · Выполнено:{' '}
          {tasks.filter((task) => task.done).length}
        </p>
      </section>
    </main>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
