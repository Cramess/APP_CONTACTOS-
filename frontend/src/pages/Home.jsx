import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search } from 'lucide-react';
import ContactList from '../components/ContactList.jsx';
import { obtenerContactos } from '../services/api.js';

export default function Home() {
  const [contactos, setContactos] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  const cargarContactos = async () => {
    try {
      setCargando(true);
      setError('');
      const { data } = await obtenerContactos();
      setContactos(data);
    } catch (err) {
      setError(err.response?.data?.message || 'No se pudieron cargar los contactos.');
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarContactos();
  }, []);

  const contactosFiltrados = useMemo(() => {
    const texto = busqueda.trim().toLowerCase();
    if (!texto) return contactos;

    return contactos.filter((contacto) =>
      [contacto.nombre, contacto.email, contacto.telefono]
        .filter(Boolean)
        .some((valor) => valor.toLowerCase().includes(texto))
    );
  }, [busqueda, contactos]);

  return (
    <>
      <header className="page-header">
        <div>
          <h1>Contactos</h1>
          <p>Gestiona tu agenda con datos guardados en MongoDB.</p>
        </div>
        <Link className="button" to="/crear">
          <Plus size={18} />
          Nuevo
        </Link>
      </header>

      <div className="toolbar">
        <Search size={20} color="#64748b" />
        <input
          className="search"
          type="search"
          placeholder="Buscar por nombre, correo o telefono"
          value={busqueda}
          onChange={(event) => setBusqueda(event.target.value)}
        />
      </div>

      {error && <div className="error-box">{error}</div>}
      {!error && (
        <ContactList
          contactos={contactosFiltrados}
          cargando={cargando}
          onContactoEliminado={cargarContactos}
        />
      )}
    </>
  );
}
