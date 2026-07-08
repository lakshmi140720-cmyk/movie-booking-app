import { useState } from "react";
import avatar from "../assets/avatar.jpg";
import leo from "../assets/leo.jpg";
import jailer from "../assets/jailer.jpg";
import kanguva from "../assets/kanguva.jpg";
import coolie from "../assets/coolie.jpg";
import goodbadugly from "../assets/goodbadugly.jpg";
function MovieList({ setSelectedMovie }) {

    const [search, setSearch] = useState("");

const movies = [
    {
        name: "Avatar: Fire and Ash",
        rating: "8.5",
        genre: "Action | Adventure",
        image: avatar
    },
    {
        name: "Leo",
        rating: "8.0",
        genre: "Action | Thriller",
        image: leo
    },
    {
        name: "Jailer",
        rating: "7.8",
        genre: "Action | Drama",
        image: jailer
    },
    {
        name: "Kanguva",
        rating: "7.5",
        genre: "Action | Fantasy",
        image: kanguva
    },
    {
        name: "Coolie",
        rating: "8.7",
        genre: "Action | Thriller",
        image: coolie
    },
    {
        name: "Good Bad Ugly",
        rating: "8.2",
        genre: "Action | Comedy",
        image: goodbadugly
    }
];

    return (

        <>

            <div className="search-box">

                <input
                    type="text"
                    placeholder="Search Movie..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

            </div>

            <div className="movie-list">

                {
                    movies
                        .filter((movie) =>
                            movie.name.toLowerCase().includes(search.toLowerCase())
                        )
                        .map((movie) => (

                            <div className="movie-box" key={movie.name}>

                                <img
                                    src={movie.image}
                                    alt={movie.name}
                                    className="movie-image"
                                />

                                <h2>{movie.name}</h2>

                                <p>⭐ {movie.rating}</p>

                                <p>🎭 {movie.genre}</p>

                                <button
                                    onClick={() => setSelectedMovie(movie.name)}
                                >
                                    Book Now
                                </button>

                            </div>

                        ))
                }

            </div>

        </>

    );

}

export default MovieList;