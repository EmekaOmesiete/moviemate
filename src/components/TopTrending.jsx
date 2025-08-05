import React from 'react'
import data from '../assets/movie.json/movie.json'
import './TopTrending.css'

const TopTrending = ({movies}) => {
  return (
        <div className='top-trending-container'>
      <h2>Top Trending Movies</h2>
      <div style={{ display: 'flex', flexWrap: 'nowrap', gap: '1rem', }}>
        {movies.map((movie, index) => (
          <div key={index} style={{ width: '200px', border: '1px solid #ccc', padding: '1rem' }}>
            <img src={movie.image} alt={movie.title} style={{ width: '80%' }} />
            <h3>{movie.title}</h3>
            <p><strong>Year:</strong> {movie.year}</p>
            <p><strong>Rating:</strong> {movie.rating}</p>
            <p><strong>Genre:</strong> {movie.genre}</p>
          </div>
        ))}
      </div>
    </div>

  );
};

export default TopTrending;
