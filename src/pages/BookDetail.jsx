import { useParams, useNavigate, Link } from 'react-router-dom';
import { books } from '../data/books';

function BookDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const book = books.find((b) => b.id === Number(id));

  if (!book) {
    return (
      <div className="container not-found">
        <h2>Buku Tidak Ditemukan</h2>
        <p style={{ color: '#64748b', margin: '0.75rem 0 1.5rem' }}>
          Buku dengan ID "{id}" tidak tersedia di katalog.
        </p>
        <button onClick={() => navigate('/books')} className="btn btn-primary">
          Kembali ke Daftar Buku
        </button>
      </div>
    );
  }

  return (
    <div className="container">
      <p style={{ marginBottom: '1rem', fontSize: '0.9rem', color: '#64748b' }}>
        <Link to="/books" style={{ color: '#2563eb' }}>
          Daftar Buku
        </Link>{' '}
        / {book.title}
      </p>

      <div className="detail-box">
        <div className="detail-cover" style={{ backgroundColor: book.color }}>
          {book.title.charAt(0)}
        </div>
        <div className="detail-info">
          <span className="badge">{book.category}</span>
          <h1 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>{book.title}</h1>
          <p style={{ color: '#475569', marginBottom: '1rem' }}>
            <strong>Penulis:</strong> {book.author} &bull; <strong>Tahun:</strong> {book.year} &bull;{' '}
            <strong>Halaman:</strong> {book.pages} hal.
          </p>
          <p style={{ color: '#334155', marginBottom: '1.5rem' }}>{book.description}</p>
          <button onClick={() => navigate(-1)} className="btn btn-secondary">
            &larr; Kembali
          </button>
        </div>
      </div>
    </div>
  );
}

export default BookDetail;