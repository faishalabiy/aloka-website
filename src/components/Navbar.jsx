// src/components/Navbar.jsx
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="bg-primary text-white py-4 px-6">
      <div className="container mx-auto flex justify-between items-center">
        {/* Ganti teks dengan logo */}
        <Link to="/" className="flex items-center">
          <img 
            src="/logo-aloka.png" 
            alt="Aloka Digital Solution" 
            className="h-8 w-auto" 
          />
        </Link>
        <ul className="flex space-x-6 text-sm">
          <li><Link to="/" className="hover:text-highlight transition">Beranda</Link></li>
          <li><Link to="/layanan" className="hover:text-highlight transition">Layanan</Link></li>
          <li><Link to="/portofolio" className="hover:text-highlight transition">Portofolio</Link></li>
          <li><Link to="/tentang" className="hover:text-highlight transition">Tentang</Link></li>
          <li><Link to="/kontak" className="hover:text-highlight transition">Kontak</Link></li>
        </ul>
      </div>
    </nav>
  );
}