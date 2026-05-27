import { Link } from 'react-router-dom';
import { Edit, Mail, MapPin, Phone, Trash2 } from 'lucide-react';
import { eliminarContacto } from '../services/api.js';

export default function ContactCard({ contacto, onContactoEliminado }) {
  const handleDelete = async () => {
    const confirmado = window.confirm(`Eliminar a ${contacto.nombre}?`);
    if (!confirmado) return;

    await eliminarContacto(contacto._id);
    onContactoEliminado();
  };

  return (
    <article className="contact-card">
      <h2>{contacto.nombre}</h2>
      <p>
        <Mail size={15} /> {contacto.email}
      </p>
      <p>
        <Phone size={15} /> {contacto.telefono}
      </p>
      {contacto.direccion && (
        <p>
          <MapPin size={15} /> {contacto.direccion}
        </p>
      )}
      {contacto.notas && <p>{contacto.notas}</p>}
      <div className="contact-card__actions">
        <Link className="button secondary" to={`/editar/${contacto._id}`}>
          <Edit size={17} />
          Editar
        </Link>
        <button className="button danger" type="button" onClick={handleDelete}>
          <Trash2 size={17} />
          Eliminar
        </button>
      </div>
    </article>
  );
}
