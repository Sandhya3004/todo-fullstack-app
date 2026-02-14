import api from './api';

const todoService = {

  // CREATE
  createTodo: async (todoData) => {
    return await api.post('/todos', todoData);
  },

  // READ ALL
  getAllTodos: async () => {
    return await api.get('/todos');
  },

  // DELETE
  deleteTodo: async (id) => {
    return await api.delete(`/todos/${id}`);
  },

  // UPDATE (PUT)
  updateTodo: async (id, todoData) => {
    return await api.put(`/todos/${id}`, todoData);
  },

  // TOGGLE (You don't have PATCH in backend, so use PUT)
  toggleTodo: async (id) => {
    const response = await api.get(`/todos/${id}`);
    const todo = response.data;

    return await api.put(`/todos/${id}`, {
      ...todo,
      completed: !todo.completed
    });
  }
};

export default todoService;
