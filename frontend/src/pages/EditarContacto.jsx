import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ContactForm from '../components/ContactForm.jsx';
import { actualizarContacto, obtenerContacto } from '../services/api.js';

export default function EditarContacto() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [contacto, setContacto] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const cargarContacto = async () => {
      try {
        setError('');
        const { data } = await obtenerContacto(id);
        setContacto(data);
      } catch (err) {
        setError(err.response?.data?.message || 'No se pudo cargar el contacto.');
      } finally {
        setCargando(false);
      }
    };

    cargarContacto();
  }, [id]);

  const handleSubmit = async (datos) => {
    await actualizarContacto(id, datos);
    navigate('/');
  };

  return (
    <>
      <header className="page-header">
        <div>
          <h1>Editar contacto</h1>
          <p>Actualiza la informacion guardada.</p>
        </div>
      </header>

      {cargando && <div className="empty-state">Cargando contacto...</div>}
      {error && <div className="error-box">{error}</div>}
      {!cargando && !error && contacto && (
        <ContactForm contactoInicial={contacto} onSubmit={handleSubmit} submitLabel="Actualizar" />
      )}
    </>
  );
}
