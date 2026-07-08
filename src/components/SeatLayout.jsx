import { useState } from "react";


function SeatLayout({ setSelectedSeats }){

    const seats = [
        "A1","A2","A3","A4",
        "B1","B2","B3","B4",
        "C1","C2","C3","C4"
    ];


    const [selectedSeats, setSeats] = useState([]);


    function selectSeat(seat){

        let updatedSeats;


        if(selectedSeats.includes(seat)){

            updatedSeats = selectedSeats.filter(
                (item)=> item !== seat
            );

        }
        else{

            updatedSeats = [
                ...selectedSeats,
                seat
            ];

        }


        setSeats(updatedSeats);

        setSelectedSeats(updatedSeats);

    }


    return(

        <div className="seat-container">

            <h3>Select Seats</h3>


            <div className="seats">

            {
                seats.map((seat)=>(

                    <button

                        key={seat}

                        onClick={()=>selectSeat(seat)}

                        className={
                            selectedSeats.includes(seat)
                            ? "selected"
                            : ""
                        }

                    >

                        {seat}

                    </button>

                ))
            }

            </div>


            <h4>
                Selected Seats: {selectedSeats.join(", ")}
            </h4>


            <h4>
                Total: ₹{selectedSeats.length * 200}
            </h4>


        </div>

    )

}


export default SeatLayout;