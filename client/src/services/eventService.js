import api from './api';

export const fetchEvents = (params) => api.get('/events', { params });
export const fetchEvent = (id) => api.get(`/events/${id}`);
export const createEvent = (data) => api.post('/events', data);
export const registerForEvent = (id, data) => api.post(`/events/${id}/register`, data);
export const fetchMyRegistrations = () => api.get('/events/my-registrations');
