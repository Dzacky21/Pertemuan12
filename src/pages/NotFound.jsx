import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="not-found">
      <h1>404</h1>
      <h2 style={{ marginBottom: '0.5rem' }}>Halaman Tidak Ditemukan</h2>
      <p style={{ color: '#64748b', marginBottom: '1.5rem' }}>
        Maaf, URL yang kamu tuju tidak tersedia.
      </p>
      <Link to="/" className="btn btn-primary">
        Kembali ke Home
      </Link>
    </div>
  );
}

export default NotFound;