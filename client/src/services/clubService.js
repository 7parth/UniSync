import api from './api';

export const fetchClubs = (params) => api.get('/clubs', { params });
export const fetchClub = (id) => api.get(`/clubs/${id}`);
export const joinClub = (id) => api.post(`/clubs/${id}/join`);
export const leaveClub = (id) => api.post(`/clubs/${id}/leave`);
