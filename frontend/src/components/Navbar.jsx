import { NavLink } from 'react-router-dom';
import { BookUser, Home, Plus } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar__inner">
        <NavLink className="brand" to="/">
          <span className="brand__icon">
            <BookUser size={20} />
          </span>
          Contactos App
        </NavLink>
        <div className="nav-links">
          <NavLink className="nav-link" to="/">
            <Home size={18} />
            Inicio
          </NavLink>
          <NavLink className="nav-link" to="/crear">
            <Plus size={18} />
            Crear
          </NavLink>
        </div>
      </div>
    </nav>
  );
}
