import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api/contactos';

export const obtenerContactos = () => axios.get(API_URL);

export const obtenerContacto = (id) => axios.get(`${API_URL}/${id}`);

export const crearContacto = (contacto) => axios.post(API_URL, contacto);

export const actualizarContacto = (id, contacto) => axios.put(`${API_URL}/${id}`, contacto);

export const eliminarContacto = (id) => axios.delete(`${API_URL}/${id}`);
