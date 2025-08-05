import React from 'react'
import data from '../assets/movie.json/movie.json'
import './Movies.css'

const Movies = ({movies}) => {
  return (
      <div className='movie-hero-container'>
      <h2>Movies</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', }}>
        {movies.map((movie, index) => (
          <div key={index} style={{ width: '200px', border: '1px solid #ccc', padding: '1rem' }}>
            <img src={movie.image} alt={movie.title} style={{ width: '90%' }} />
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

export default Movies;
