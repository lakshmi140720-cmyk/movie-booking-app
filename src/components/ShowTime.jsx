function ShowTime({ showTime, setShowTime }) {

    const timings = [
        "10:00 AM",
        "1:00 PM",
        "4:00 PM",
        "7:00 PM"
    ];

    return (

        <div className="show-time">

            <h3>Select Show Time</h3>

            {
                timings.map((time) => (

                    <button
                        key={time}
                        className={showTime === time ? "selected" : ""}
                        onClick={() => setShowTime(time)}
                    >
                        {time}
                    </button>

                ))
            }

        </div>

    );

}

export default ShowTime;