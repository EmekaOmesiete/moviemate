import './Header.css'

const Header = () => {
  return (
    <section className="homepage">
        <header className="header"
style={{ backgroundImage: 'url("https://image.tmdb.org/t/p/original//cWO5NDkKqpOuwxu4vFc4PtL8aNF.jpg")' }}  >
       <div className='top-bar'>
            <div className="logo">MovieMate2.0</div>
            <nav className='nav'>
                <a href="#home" className='nav-home'>Home</a>
                <a href="#movies" className='nav-movies'>Movies</a>
                <a href="#tv-series" className='nav-tv-series'>TV-Series</a>
            </nav>
            <search className='header-icon'>
                <img src="https://img.icons8.com/?size=100&id=W0xu6u7K9A0F&format=png&color=000000" alt="" />
            </search>
            </div>
            <main className='main-content'>
                <div className='hero-text'>
                    <h1>Eyes of Wakanda</h1>
                    <div className='info-row'>
                        <div className='info-icon'>
                            <img src="data:image/svg+xml,%3Csvg%20stroke%3D%22currentColor%22%20fill%3D%22currentColor%22%20stroke-width%3D%220%22%20viewBox%3D%220%200%2024%2024%22%20height%3D%221em%22%20width%3D%221em%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20fill%3D%22none%22%20d%3D%22M0%200h24v24H0V0z%22%3E%3C%2Fpath%3E%3Cpath%20d%3D%22M21%206h-7.59l3.29-3.29L16%202l-4%204-4-4-.71.71L10.59%206H3a2%202%200%2000-2%202v12c0%201.1.9%202%202%202h18c1.1%200%202-.9%202-2V8a2%202%200%2000-2-2zm0%2014H3V8h18v12zM9%2010v8l7-4z%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E" alt="" />
                        </div>
                    <div className='rating'>★ 5.5</div>
                    <div className='genres'>
                        <span>Action & Adventure</span>
                        <span>Animation</span>
                        <span>Sci-Fi Fantasy</span>
                    </div>
                    </div>
                    <p className='description'>
                        Follow the adventures of brave Wakandan warriors throughout history in this globe-trotting adventure where they must carry out dangerous missions to retrieve Vibranium artifacts from the enemies of Wakanda. They are the Hatut Zaraze and this is their story.
                         </p>
                         <div className='buttons'>
                            <button className='watch-now'> ▶ Watch now</button>
                            <button className='trailer'> 🎬 Trailer</button>
                         </div>
                </div>
            </main>
        </header>

    </section>
    

      
  )
};

export default Header;
