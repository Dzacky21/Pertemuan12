import { Link } from 'react-router-dom';
import { books } from '../data/books';

function Home() {
  const totalBooks = books.length;
  const totalCategories = new Set(books.map((b) => b.category)).size;

  return (
    <div>
      {/* Hero Section Baru */}
      <section className="hero-modern">
        <div className="hero-content">
          <span className="hero-badge">Katalog Digital &bull; Sistem Informasi</span>
          <h1>Temukan Referensi Belajar Terbaik di PustakaSI</h1>
          <p>
            Kumpulan buku pilihan seputar pemrograman web, JavaScript, React, dan
            basis data untuk membantu perjalanan kuliahmu di semester 3.
          </p>
          <div className="hero-actions">
            <Link to="/books" className="btn btn-white">
              Jelajahi Koleksi &rarr;
            </Link>
            <Link to="/about" className="btn btn-outline-white">
              Tentang Kami
            </Link>
          </div>
        </div>
      </section>

      {/* Kartu Fitur */}
      <section className="container" style={{ marginTop: '-2.5rem' }}>
        <div className="grid">
          <div className="feature-card">
            <div className="feature-icon" style={{ background: '#eff6ff', color: '#2563eb' }}>
              &#9889;
            </div>
            <h3>Navigasi Cepat (SPA)</h3>
            <p>
              Berpindah antar halaman secara instan tanpa reload browser menggunakan
              React Router DOM.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon" style={{ background: '#ecfdf5', color: '#059669' }}>
              &#128269;
            </div>
            <h3>Pencarian & Filter</h3>
            <p>
              Temukan buku berdasarkan judul, penulis, atau filter sesuai kategori
              mata kuliah dengan mudah.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon" style={{ background: '#f5f3ff', color: '#7c3aed' }}>
              &#128214;
            </div>
            <h3>Detail Dinamis</h3>
            <p>
              Setiap buku memiliki halaman detail tersendiri lengkap dengan sinopsis
              dan jumlah halaman via URL parameter.
            </p>
          </div>
        </div>

        {/* Highlight Statistik */}
        <div className="stats-strip">
          <div className="stat-item">
            <span className="stat-number">{totalBooks}+</span>
            <span className="stat-label">Koleksi Buku</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-number">{totalCategories}</span>
            <span className="stat-label">Kategori Topik</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-number">100%</span>
            <span className="stat-label">SPA & Responsif</span>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;