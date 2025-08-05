import React from 'react'
import data from '../assets/movie.json/movie.json'
import './TvSeries.css'

const TvSeries = ({movies}) => {
  return (
      <div className='tv-series-container'>
      <h2>TV-Series</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', }}>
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
    
  )
}

export default TvSeries;
