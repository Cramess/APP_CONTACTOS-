import ContactCard from './ContactCard.jsx';

export default function ContactList({ contactos, cargando, onContactoEliminado }) {
  if (cargando) {
    return <div className="empty-state">Cargando contactos...</div>;
  }

  if (contactos.length === 0) {
    return <div className="empty-state">No hay contactos para mostrar.</div>;
  }

  return (
    <section className="contact-grid">
      {contactos.map((contacto) => (
        <ContactCard
          key={contacto._id}
          contacto={contacto}
          onContactoEliminado={onContactoEliminado}
        />
      ))}
    </section>
  );
}
