import { useState, useEffect } from 'react';

function App() {
  // 1. تعريف السجنالز (State) في ريأكت
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  // 2. جلب البيانات (شبه الـ ngOnInit)
  useEffect(() => {
    const TMDB_TOKEN = 'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI2YmE3NjljMDQwNjI2ZTYzYjA3ZTI1Y2I5MGZkNmM4NyIsIm5iZiI6MTcyMDE5MTc1Ni4wMjksInN1YiI6IjY2ODgwYjBjNDY0MjUyYWZlYzc1ZGE2MyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.W0x3F7Fb0jXA1b1acg6JcQjJ2QJy_su2LhoBjlH4NHk'; // <--- حط التوكن بتاعك هنا

    const options = {
      method: 'GET',
      headers: {
        accept: 'application/json',
        Authorization: `Bearer ${TMDB_TOKEN}`
      }
    };

    fetch('https://api.themoviedb.org/3/movie/popular?language=en-US&page=1', options)
      .then(res => res.json())
      .then(data => {
        if (data.results) {
          setMovies(data.results);
        }
        setIsLoading(false);
      })
      .catch(err => {
        console.error('Error:', err);
        setIsLoading(false);
      });
  }, []);

  // 3. منطق الفلترة (شبه الـ computed في أنجولار)
  const filteredMovies = movies.filter(movie =>
    movie.title?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ 
      padding: '40px', 
      backgroundColor: '#141414', 
      minHeight: '100vh', 
      color: 'white', 
      fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif' 
    }}>
      
      <header style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{ color: '#E50914', fontSize: '2.5rem', fontWeight: 'bold' }}>REACT MOVIE LAB</h1>
        <p style={{ color: '#aaa' }}>React.js Transition Project - TMDB API</p>
      </header>

      {/* Search Bar */}
      <div style={{ maxWidth: '600px', margin: '0 auto 40px auto' }}>
        <input 
          type="text" 
          placeholder="Search for a movie..." 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ 
            padding: '15px 25px', 
            width: '100%', 
            borderRadius: '30px', 
            border: '1px solid #333', 
            backgroundColor: '#222', 
            color: 'white',
            outline: 'none',
            fontSize: '1rem'
          }}
        />
      </div>

      {/* Movie Grid */}
      {isLoading ? (
        <div style={{ textAlign: 'center', fontSize: '1.2rem' }}>Loading Movies...</div>
      ) : (
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', 
          gap: '25px' 
        }}>
          {filteredMovies.map(movie => (
            <div key={movie.id} style={{ 
              backgroundColor: '#1d1d1d', 
              borderRadius: '12px', 
              overflow: 'hidden', 
              transition: 'transform 0.3s',
              border: '1px solid #333'
            }}>
              <img 
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} 
                alt={movie.title} 
                style={{ width: '100%', display: 'block' }}
              />
              <div style={{ padding: '15px' }}>
                <h3 style={{ fontSize: '1rem', marginBottom: '10px', height: '40px', overflow: 'hidden' }}>
                  {movie.title}
                </h3>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: '#f5c518', fontWeight: 'bold' }}>⭐ {movie.vote_average.toFixed(1)}</span>
                  <span style={{ fontSize: '0.8rem', color: '#777' }}>{movie.release_date?.split('-')[0]}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {filteredMovies.length === 0 && !isLoading && (
        <div style={{ textAlign: 'center', marginTop: '50px', color: '#555' }}>
          No movies found matching your search.
        </div>
      )}
    </div>
  );
}

export default App;