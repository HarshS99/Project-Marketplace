import api from './api';

export const generateIdea = (prompt) => api.post('/ai/generate-idea', { prompt });
