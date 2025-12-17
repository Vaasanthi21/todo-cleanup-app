import React, { useState } from 'react';
import TodosList from './components/TodosList';

const App = () => {
  const [showTodos, setShowTodos] = useState(true);

  return (
    <main style={{ padding: '1rem', fontFamily: 'system-ui, sans-serif' }}>
      <h1>Todos with Cleanup</h1>
      <button onClick={() => setShowTodos(false)}>
        Unmount Todos
      </button>
      {showTodos && <TodosList />}
    </main>
  );
};

export default App;
