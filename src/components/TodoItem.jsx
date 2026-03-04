export default function TodoItem({ task }) {
  return (
    <li style={{ 
      listStyle: 'none', 
      padding: '10px', 
      borderBottom: '1px solid #444',
      textDecoration: task.completed ? 'line-through' : 'none' 
    }}>
      {task.text}
    </li>
  );
}