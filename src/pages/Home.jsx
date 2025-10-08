// src/pages/Home.jsx
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Waves from '../components/Waves';

export default function Home() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Navbar - sticky saat discroll */}
      <nav
        className={`fixed top-0 left-0 w-full z-50 px-6 py-4 transition-all duration-300 ${
          scrolled
            ? 'bg-primary shadow-md'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="h-10 w-10 bg-white rounded-sm flex items-center justify-center">
            <span className="text-primary text-xs font-bold">DC</span>
          </div>
          <div className="hidden md:flex space-x-8">
            <Link to="/" className={`hover:text-highlight transition ${scrolled ? 'text-white' : 'text-white'}`}>
              Beranda
            </Link>
            <Link to="/layanan" className={`hover:text-highlight transition ${scrolled ? 'text-white' : 'text-white'}`}>
              Layanan
            </Link>
            <Link to="/portofolio" className={`hover:text-highlight transition ${scrolled ? 'text-white' : 'text-white'}`}>
              Portofolio
            </Link>
            <Link to="/tentang" className={`hover:text-highlight transition ${scrolled ? 'text-white' : 'text-white'}`}>
              Tentang
            </Link>
            <Link to="/kontak" className={`hover:text-highlight transition ${scrolled ? 'text-white' : 'text-white'}`}>
              Kontak
            </Link>
          </div>
          {/* Tombol mobile menu bisa ditambahkan di sini */}
        </div>
      </nav>

      {/* Jumbotron dengan gradasi (tanpa navbar di dalamnya lagi) */}
      <section 
        className="pt-24 pb-20 px-6 relative overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #1E3A5F 0%, #4A55A2 30%, #2C7BE5 100%)',
          color: 'white',
          minHeight: '100vh',
        }}
      >
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            Digital Clarity. <span className="text-white">Business Illuminated.</span>
          </h1>
          <p className="mt-6 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed opacity-90">
            Kami membantu UMKM dan perusahaan membangun solusi web & mobile yang andal, transparan, dan berkelanjutan — tanpa ribet.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/kontak"
              className="bg-white text-primary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition shadow-lg hover:shadow-xl"
            >
              Konsultasi Gratis
            </Link>
            <Link
              to="/portofolio"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-primary transition"
            >
              Lihat Portofolio
            </Link>
          </div>
          <div className="mt-16 flex justify-center">
            <div className="w-24 h-1 bg-white rounded-full"></div>
          </div>
        </div>

        {/* Gelombang putih di bawah jumbotron */}
        <div className="absolute bottom-0 left-0 w-full">
          <Waves />
        </div>
      </section>

      {/* Layanan Kami — latar krem */}
      <section 
        className="py-16 px-6" 
        style={{ backgroundColor: '#F5F0E6' }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-primary">Layanan Kami</h2>
          <p className="mt-4 text-dark">
            Fokus pada kebutuhan bisnis Anda
          </p>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Website Responsif", desc: "SEO-friendly, cepat, dan mudah dikelola" },
              { title: "Aplikasi Mobile", desc: "iOS & Android dengan UX terbaik" },
              { title: "Integrasi Sistem", desc: "Konektivitas antar platform yang mulus" }
            ].map((service, i) => (
              <div key={i} className="p-6 border border-gray-200 rounded-xl hover:shadow-md transition bg-white">
                <h3 className="text-xl font-semibold text-primary">{service.title}</h3>
                <p className="mt-2 text-gray-600">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Area di atas footer */}
      <section 
        className="py-12 px-6" 
        style={{ backgroundColor: '#F5F0E6' }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-2xl font-semibold text-primary">Siap Memulai?</h3>
          <p className="mt-4 text-gray-700">
            Hubungi kami sekarang untuk konsultasi gratis dan temukan solusi digital yang tepat untuk bisnis Anda.
          </p>
          <div className="mt-8">
            <Link
              to="/kontak"
              className="inline-block bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition"
            >
              Mulai Sekarang
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}