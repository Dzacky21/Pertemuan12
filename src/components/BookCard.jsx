import { Link } from 'react-router-dom';

function BookCard({ book }) {
  return (
    <div className="card">
      <div className="card-cover" style={{ backgroundColor: book.color }}>
        {book.title.charAt(0)}
      </div>
      <div className="card-body">
        <span className="badge">{book.category}</span>
        <h3 className="card-title">{book.title}</h3>
        <p className="card-meta">
          {book.author} &bull; {book.year}
        </p>
        <Link to={`/books/${book.id}`} className="btn btn-primary" style={{ textAlign: 'center' }}>
          Lihat Detail
        </Link>
      </div>
    </div>
  );
}

export default BookCard;