import { useState, useEffect } from 'react';
import { books as initialBooks } from '../data/books';
import BookCard from '../components/BookCard';

function BookList() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Semua');

  // useEffect dengan dependency array [] (simulasi fetch data)
  useEffect(() => {
    const timer = setTimeout(() => {
      setBooks(initialBooks);
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  const categories = ['Semua', ...new Set(initialBooks.map((b) => b.category))];

  const filteredBooks = books.filter((book) => {
    const matchSearch =
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === 'Semua' || book.category === category;
    return matchSearch && matchCategory;
  });

  return (
    <div className="container">
      <h1 style={{ marginBottom: '0.4rem' }}>Daftar Buku</h1>
      <p style={{ color: '#64748b', marginBottom: '1.5rem' }}>
        Temukan referensi belajar yang sesuai dengan kebutuhanmu.
      </p>

      {/* Bonus: Search dan Filter */}
      <div className="toolbar">
        <input
          type="text"
          placeholder="Cari judul atau penulis..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="filter-select"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <p style={{ textAlign: 'center', padding: '3rem', color: '#64748b' }}>
          Memuat daftar buku...
        </p>
      ) : filteredBooks.length === 0 ? (
        <p style={{ textAlign: 'center', padding: '3rem', color: '#64748b' }}>
          Buku tidak ditemukan. Coba kata kunci lain.
        </p>
      ) : (
        <div className="grid">
          {filteredBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      )}
    </div>
  );
}

export default BookList;