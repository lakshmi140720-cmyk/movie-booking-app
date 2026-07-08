function Navbar({ selectedMovie }) {

    return (

        <nav className="navbar">

            <h2>🎬 CineBook</h2>

            {
                !selectedMovie ? (

                    <div className="nav-links">

                        <a href="#movies">Movies</a>

                    </div>

                ) : (

                    <div className="nav-links">

                        <a href="#showtime">Show Time</a>

                        <a href="#seats">Seats</a>

                        <a href="#booking">Booking</a>

                    </div>

                )
            }

        </nav>

    );

}

export default Navbar;