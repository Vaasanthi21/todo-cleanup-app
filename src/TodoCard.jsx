const TodoCard = ({ userId, title, completed }) => {
  return (
    <div style={{
      border: '1px solid #ccc',
      padding: '0.75rem',
      marginBottom: '0.5rem',
      borderRadius: '6px',
      backgroundColor: completed ? '#e0ffe0' : '#ffe0e0'
    }}>
      <p><strong>User ID:</strong> {userId}</p>
      <p><strong>Title:</strong> {title}</p>
      <p><strong>Status:</strong> {completed ? 'Completed' : 'Pending'}</p>
    </div>
  );
};

export default TodoCard;
