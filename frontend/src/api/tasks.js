import { apiRequest } from './client';

export const getTasks = (token) =>
  apiRequest('/api/tasks', {}, token);

export const createTask = (token, data) =>
  apiRequest('/api/tasks', {
    method: 'POST',
    body: JSON.stringify(data),
  }, token);

export const updateTask = (token, id, data) =>
  apiRequest(`/api/tasks/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  }, token);

export const deleteTask = (token, id) =>
  apiRequest(`/api/tasks/${id}`, {
    method: 'DELETE',
  }, token);
