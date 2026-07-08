import { useState } from "react";

function BookingSummary({ movie, seats, showTime }) {

    const [confirmed, setConfirmed] = useState(false);

    return (

        <div className="booking-summary">

            <h2>Booking Summary</h2>

            <p>
                Movie: {movie}
            </p>

            <p>
                Show Time: {showTime || "Not Selected"}
            </p>

            <p>
                Seats: {seats.join(", ") || "No Seats Selected"}
            </p>

            <p>
                Total: ₹{seats.length * 200}
            </p>

            <button
                onClick={() => setConfirmed(true)}
            >
                Confirm Booking
            </button>

            {
                confirmed && (
                    <h3 className="success">
                        🎉 Booking Confirmed Successfully!
                    </h3>
                )
            }

        </div>

    );

}

export default BookingSummary;