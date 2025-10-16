
import { useState, useMemo } from 'react';
import { moviesData } from './data/movies';
import './App.css';


const MOVIES_PER_PAGE = 12;

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

 
  const filteredMovies = useMemo(() => {
    return moviesData.filter(movie =>
      movie.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);


  const totalPages = Math.ceil(filteredMovies.length / MOVIES_PER_PAGE);

  const currentMovies = filteredMovies.slice(
    (currentPage - 1) * MOVIES_PER_PAGE,
    currentPage * MOVIES_PER_PAGE
  );


  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
    setCurrentPage(1); 
  };

  return (
    <div className="app-container">
      <h1>Поиск фильмов</h1>
      
      {/* Компонент поиска */}
      <div className="search-bar">
        <input
          type="text"
          placeholder="Введите название фильма..."
          value={searchTerm}
          onChange={handleSearchChange}
        />
      </div>

      {/* Сетка с фильмами */}
      <div className="movies-grid">
        {currentMovies.map(movie => (
          <div key={movie.id} className="movie-card">
            <img src={movie.posterUrl} alt={movie.title} />
            <h3>{movie.title} ({movie.year})</h3>
          </div>
        ))}
      </div>

      {/* Компонент пагинации */}
      {totalPages > 1 && (
        <div className="pagination">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
            <button
              key={page}
              className={currentPage === page ? 'active' : ''}
              onClick={() => setCurrentPage(page)}
            >
              {page}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;