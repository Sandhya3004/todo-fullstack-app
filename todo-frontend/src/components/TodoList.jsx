import React, { useState, useEffect } from 'react';
import todoService from '../services/todoService';
import './TodoList.css';

const TodoList = () => {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');

  // Fetch todos on component mount
  useEffect(() => {
    fetchTodos();
  }, []);

  // GET all todos
  const fetchTodos = async () => {
    try {
      setLoading(true);
      const response = await todoService.getAllTodos();
      console.log('Fetched todos:', response.data);
      setTodos(response.data);
    } catch (error) {
      console.error('Error fetching todos:', error);
      setError('Failed to load todos');
    } finally {
      setLoading(false);
    }
  };

  // POST new todo
  const addTodo = async (e) => {
    e.preventDefault();
    if (!newTodo.trim()) return;

    try {
      setLoading(true);
      setError('');
      
      const todoData = {
        title: newTodo.trim(),
        completed: false
      };
      
      console.log('Adding todo:', todoData);
      const response = await todoService.createTodo(todoData);
      console.log('Add response:', response.data);
      
      // Update local state with new todo
      setTodos([...todos, response.data]);
      setNewTodo('');
    } catch (error) {
      console.error('Error adding todo:', error);
      setError('Failed to add todo');
    } finally {
      setLoading(false);
    }
  };

  // DELETE todo
  const deleteTodo = async (id) => {
    try {
      setLoading(true);
      console.log('Deleting todo with ID:', id);
      
      await todoService.deleteTodo(id);
      
      // Remove from local state
      setTodos(todos.filter(todo => todo.id !== id));
      console.log('Todo deleted successfully');
    } catch (error) {
      console.error('Error deleting todo:', error);
      setError('Failed to delete todo');
    } finally {
      setLoading(false);
    }
  };

  // PATCH toggle todo status
  const toggleTodo = async (id) => {
    try {
      console.log('Toggling todo with ID:', id);
      
      const response = await todoService.toggleTodo(id);
      console.log('Toggle response:', response.data);
      
      // Update local state with toggled todo
      setTodos(todos.map(todo => 
        todo.id === id ? response.data : todo
      ));
    } catch (error) {
      console.error('Error toggling todo:', error);
      setError('Failed to update todo');
    }
  };

  // PUT update todo (full update)
  const updateTodo = async (id, newTitle) => {
    if (!newTitle.trim()) return;
    
    try {
      setLoading(true);
      
      // Find the todo to update
      const todoToUpdate = todos.find(t => t.id === id);
      
      const updatedTodo = {
        ...todoToUpdate,
        title: newTitle.trim()
      };
      
      console.log('Updating todo:', updatedTodo);
      const response = await todoService.updateTodo(id, updatedTodo);
      console.log('Update response:', response.data);
      
      // Update local state
      setTodos(todos.map(todo => 
        todo.id === id ? response.data : todo
      ));
      
      // Exit edit mode
      setEditingId(null);
      setEditText('');
    } catch (error) {
      console.error('Error updating todo:', error);
      setError('Failed to update todo');
    } finally {
      setLoading(false);
    }
  };

  // Start editing a todo
  const startEditing = (todo) => {
    setEditingId(todo.id);
    setEditText(todo.title);
  };

  // Cancel editing
  const cancelEditing = () => {
    setEditingId(null);
    setEditText('');
  };

  // Handle edit form submit
  const handleEditSubmit = (e, id) => {
    e.preventDefault();
    updateTodo(id, editText);
  };

  if (loading && todos.length === 0) {
    return <div className="loading">Loading todos...</div>;
  }

  return (
    <div className="todo-container">
      <h1>📝 Todo List</h1>
      
      {/* API URL Display for debugging */}
      <div className="api-info">
        API: {import.meta.env.VITE_API_BASE_URL}
      </div>
      
      {error && (
        <div className="error-message">
          {error}
          <button onClick={fetchTodos} className="retry-btn">Retry</button>
        </div>
      )}
      
      {/* Add Todo Form */}
      <form onSubmit={addTodo} className="todo-form">
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Add a new todo..."
          className="todo-input"
          disabled={loading}
        />
        <button 
          type="submit" 
          className="todo-button"
          disabled={loading || !newTodo.trim()}
        >
          {loading ? 'Adding...' : 'Add Todo'}
        </button>
      </form>

      {/* Todo Stats */}
      <div className="todo-stats">
        <span>Total: {todos.length}</span>
        <span>Completed: {todos.filter(t => t.completed).length}</span>
        <span>Pending: {todos.filter(t => !t.completed).length}</span>
      </div>

      {/* Todo List */}
      <ul className="todo-list">
        {todos.length === 0 ? (
          <p className="empty-message">No todos yet. Add one above!</p>
        ) : (
          todos.map(todo => (
            <li key={todo.id} className="todo-item">
              {editingId === todo.id ? (
                // Edit Mode
                <form onSubmit={(e) => handleEditSubmit(e, todo.id)} className="edit-form">
                  <input
                    type="text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    className="edit-input"
                    autoFocus
                  />
                  <button type="submit" className="save-btn" disabled={!editText.trim()}>
                    Save
                  </button>
                  <button type="button" onClick={cancelEditing} className="cancel-btn">
                    Cancel
                  </button>
                </form>
              ) : (
                // View Mode
                <>
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleTodo(todo.id)}
                    className="todo-checkbox"
                  />
                  <span 
                    className={todo.completed ? 'completed' : ''}
                    onDoubleClick={() => startEditing(todo)}
                  >
                    {todo.title}
                  </span>
                  <div className="todo-actions">
                    <button 
                      onClick={() => startEditing(todo)}
                      className="todo-edit"
                      title="Edit"
                    >
                      ✏️
                    </button>
                    <button 
                      onClick={() => deleteTodo(todo.id)}
                      className="todo-delete"
                      title="Delete"
                      disabled={loading}
                    >
                      🗑️
                    </button>
                  </div>
                </>
              )}
            </li>
          ))
        )}
      </ul>
    </div>
  );
};

export default TodoList;