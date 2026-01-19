import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;
console.log(API_URL);

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Contact API calls
export const contactAPI = {
  // Get all contacts
  getAll: async () => {
    const response = await api.get('/contacts');
    console.log(response.data);
    return response.data;
  },

  // Get single contact by ID
  getById: async (id) => {
    const response = await api.get(`/contacts/${id}`);
    return response.data;
  },

  // Create new contact
  create: async (contact) => {
    const newContact = {
      ...contact,
      id: Date.now().toString(),
      isFavorite: false,
      createdAt: new Date().toISOString(),
    };
    const response = await api.post('/contacts', newContact);
    return response.data;
  },

  // Update contact
  update: async (id, contact) => {
    const response = await api.put(`/contacts/${id}`, contact);
    return response.data;
  },

  // Delete contact
  delete: async (id) => {
    const response = await api.delete(`/contacts/${id}`);
    return response.data;
  },

  // Toggle favorite
  toggleFavorite: async (id, isFavorite) => {
    const response = await api.patch(`/contacts/${id}`, { isFavorite });
    return response.data;
  },
};

export default api;