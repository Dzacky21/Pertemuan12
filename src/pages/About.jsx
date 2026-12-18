function About() {
  return (
    <div className="container">
      <div className="info-box">
        <h1 style={{ marginBottom: '1rem' }}>Tentang PustakaSI</h1>
        <p style={{ marginBottom: '1rem', color: '#334155' }}>
          <strong>PustakaSI</strong> adalah aplikasi katalog buku berbasis Single Page Application (SPA)
          yang dibuat menggunakan React dan React Router DOM sebagai bagian dari Tugas Praktikum 12
          mata kuliah Teknologi Web.
        </p>
        <p style={{ color: '#475569' }}>
          <strong>Pembuat:</strong> Dimas Dzacky Aditya
          <br />
          <strong>NIM:</strong> 2500016037
          <br />
          <strong>Program Studi:</strong> Sistem Informasi (Semester 3)
        </p>
      </div>
    </div>
  );
}

export default About;