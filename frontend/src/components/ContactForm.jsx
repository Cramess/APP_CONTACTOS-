import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Save, X } from 'lucide-react';

const contactoVacio = {
  nombre: '',
  email: '',
  telefono: '',
  direccion: '',
  notas: ''
};

export default function ContactForm({ contactoInicial = contactoVacio, onSubmit, submitLabel }) {
  const [form, setForm] = useState({
    ...contactoVacio,
    ...contactoInicial
  });
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((actual) => ({ ...actual, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setGuardando(true);
    setError('');

    try {
      await onSubmit(form);
    } catch (err) {
      setError(err.response?.data?.message || 'No se pudo guardar el contacto.');
    } finally {
      setGuardando(false);
    }
  };

  return (
    <form className="form-panel" onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="nombre">Nombre</label>
          <input
            id="nombre"
            name="nombre"
            type="text"
            value={form.nombre}
            onChange={handleChange}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="email">Correo</label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="telefono">Telefono</label>
          <input
            id="telefono"
            name="telefono"
            type="tel"
            value={form.telefono}
            onChange={handleChange}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="direccion">Direccion</label>
          <input
            id="direccion"
            name="direccion"
            type="text"
            value={form.direccion}
            onChange={handleChange}
          />
        </div>

        <div className="field">
          <label htmlFor="notas">Notas</label>
          <textarea id="notas" name="notas" value={form.notas} onChange={handleChange} />
        </div>
      </div>

      {error && <p className="error-box">{error}</p>}

      <div className="form-actions">
        <Link className="button secondary" to="/">
          <X size={18} />
          Cancelar
        </Link>
        <button className="button" type="submit" disabled={guardando}>
          <Save size={18} />
          {guardando ? 'Guardando...' : submitLabel}
        </button>
      </div>
    </form>
  );
}
