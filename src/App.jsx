import { useState } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import MovieList from "./components/MovieList";
import ShowTime from "./components/ShowTime";
import SeatLayout from "./components/SeatLayout";
import BookingSummary from "./components/BookingSummary";

function App() {

    const [selectedMovie, setSelectedMovie] = useState(null);
    const [selectedSeats, setSelectedSeats] = useState([]);
    const [showTime, setShowTime] = useState("");

    return (

        <>
            <Navbar selectedMovie={selectedMovie} />

            <div className="app">

                {/* Movies Section */}
                {
    !selectedMovie && (

        <div id="movies">

            <MovieList
                setSelectedMovie={setSelectedMovie}
            />

        </div>

    )
}

                {/* Booking Section */}
                {
                    selectedMovie && (

                        <div className="booking-area">

                            <h2>
                                Selected Movie: {selectedMovie}
                            </h2>
                            <hr />
                      <button
    className="back-btn"
    onClick={() => {
        setSelectedMovie(null);
        setSelectedSeats([]);
        setShowTime("");
    }}
>
    ← Back to Movies
</button>

                            <div id="showtime">
                                <ShowTime
                                    showTime={showTime}
                                    setShowTime={setShowTime}
                                />
                            </div>
<hr />
                            <div id="seats">
                                <SeatLayout
                                    setSelectedSeats={setSelectedSeats}
                                />
                            </div>
<hr />
                            <div id="booking">
                                <BookingSummary
                                    movie={selectedMovie}
                                    seats={selectedSeats}
                                    showTime={showTime}
                                />
                                
                            </div>

                        </div>

                    )
                }

            </div>
        </>

    );

}

export default App;