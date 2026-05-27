import { useNavigate } from 'react-router-dom';
import ContactForm from '../components/ContactForm.jsx';
import { crearContacto } from '../services/api.js';

export default function CrearContacto() {
  const navigate = useNavigate();

  const handleSubmit = async (contacto) => {
    await crearContacto(contacto);
    navigate('/');
  };

  return (
    <>
      <header className="page-header">
        <div>
          <h1>Crear contacto</h1>
          <p>Registra los datos principales de una persona.</p>
        </div>
      </header>
      <ContactForm onSubmit={handleSubmit} submitLabel="Guardar" />
    </>
  );
}
