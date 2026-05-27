import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import CrearContacto from './pages/CrearContacto.jsx';
import EditarContacto from './pages/EditarContacto.jsx';

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/crear" element={<CrearContacto />} />
          <Route path="/editar/:id" element={<EditarContacto />} />
        </Routes>
      </main>
    </div>
  );
}
