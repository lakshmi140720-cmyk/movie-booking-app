function MovieCard(){

    return(
        <div className="movie-card">

            <img 
                src="https://via.placeholder.com/200x250"
                alt="Movie Poster"
            />

            <h2>Avatar: Fire and Ash</h2>

            <p>⭐ Rating: 8.5</p>

            <p>🎭 Action | Adventure</p>


            <h3>Choose Show Time</h3>

            <div className="show-time">

                <button>10:00 AM</button>

                <button>2:00 PM</button>

                <button>6:00 PM</button>

                <button>9:00 PM</button>

            </div>


            <button className="book-btn">
                Book Ticket
            </button>


        </div>
    )

}

export default MovieCard;