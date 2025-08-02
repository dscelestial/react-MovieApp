import React from 'react'

const MovieCard = ({title, url, release_date}) => {
    const onFavoriteClick = () => {
        alert("Clicked!");
    }

    return (
        <div className='movie-card'>
            <div className="movie-poster">
                <img src={url} alt={title}/>
                <div className="movie-overlay">
                    <button className='favorite-btn' onClick={onFavoriteClick}>
                        ♡
                    </button>
                </div>
            </div>
            <div className="movie-info">
                <h3>{title}</h3>
                <p>{release_date}</p>
            </div>
        </div>
    )
}

export default MovieCard