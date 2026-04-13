import "../css/MovieCard.css"
import { useMovieContext } from "../Contexts/MovieContext"
import { showSuccessToast } from "../utils/toastAlert"

function MovieCard({ movie }) {
    const { isFavorite, addToFavorites, removeFromFavorites } = useMovieContext()

    if (!movie) return null  
    const favorite = isFavorite(movie.id)

    const poster = movie.poster_path || movie.Poster
    const title = movie.title || movie.Title
    const releaseDate = movie.release_date || movie.Year

    function toggleFavorite() {
        if (favorite) {
            removeFromFavorites(movie.id)
            showSuccessToast("Removed from favorites!")
        }
        else {addToFavorites(movie)
            showSuccessToast("Added to favorites!")}
    
    }

    return (
        <div className="movie-card">
            <div className="movie-poster">
                <img src={poster} alt={title} />
                <div className="movie-overlay">
                    <button className='favorite-btn' onClick={toggleFavorite}>❤️</button>
                </div>
            </div>
            <div className="movie-info">
                <p>{releaseDate}</p>
            </div>
        </div>
    )
}

export default MovieCard