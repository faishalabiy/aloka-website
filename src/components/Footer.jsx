// src/components/Footer.jsx
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-primary text-white py-8 px-6 mt-16">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="font-bold text-xl flex items-center gap-2">
            <span className="text-highlight"></span>
            <span>Aloka Digital Solution</span>
          </h3>
          <p className="mt-2 text-sm text-gray-300">
            Digital Clarity. Business Illuminated.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Layanan</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/layanan" className="hover:text-highlight transition">Website Responsif</Link></li>
            <li><Link to="/layanan" className="hover:text-highlight transition">Mobile Apps</Link></li>
            <li><Link to="/layanan" className="hover:text-highlight transition">Integrasi Sistem</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Perusahaan</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/tentang" className="hover:text-highlight transition">Tentang Kami</Link></li>
            <li><Link to="/kontak" className="hover:text-highlight transition">Kontak</Link></li>
            <li><Link to="/portofolio" className="hover:text-highlight transition">Portofolio</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Ikuti Kami</h4>
          <div className="flex space-x-4">
            <Link href="#" className="text-white hover:text-highlight">IG</Link>
            <Link href="#" className="text-white hover:text-highlight">LI</Link>
          </div>
          <p className="mt-4 text-xs text-gray-400">
            © 2025 Aloka Digital Solution. All rights reserved.
          </p>
        </div>
      </div>
      <hr className="my-6 border-gray-700" />
      <p className="text-center text-sm">
        Dibangun dengan ❤️ dan React + Tailwind CSS
      </p>
    </footer>
  );
}