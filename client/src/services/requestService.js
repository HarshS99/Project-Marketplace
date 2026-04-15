import api from './api';

export const submitRequest = (data) => api.post('/requests', data);
export const getAllRequests = () => api.get('/requests');
export const getUserRequests = () => api.get('/requests/my');
export const updateRequestStatus = (id, status) => api.put(`/requests/${id}`, { status });
