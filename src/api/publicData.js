// src/api/publicData.js
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/public'; // Customize this as needed

export const getAchievements = () => axios.get(`${API_URL}/achievements`);
export const getEvents = () => axios.get(`${API_URL}/events`);
export const getAnnouncements = () => axios.get(`${API_URL}/announcements`);
