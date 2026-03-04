import TodoItem from './TodoItem';

const TASKS = [
  { id: 1, text: "Встановити Node.js", completed: true },
  { id: 2, text: "Створити проєкт Vite", completed: true },
  { id: 3, text: "Написати компоненти", completed: false },
  { id: 4, text: "Залити на GitHub", completed: false },
];

export default function TodoList() {
  return (
    <div style={{ background: '#222', padding: '20px', borderRadius: '10px' }}>
      <h2>Мій список задач</h2>
      <ul style={{ padding: 0 }}>
        {TASKS.map(task => <TodoItem key={task.id} task={task} />)}
      </ul>
    </div>
  );
}