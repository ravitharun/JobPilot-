import { useEffect, useState } from "react";

function Booking() {

  const Seats_db = [
    // Screen 1
    // { IsallBook: true },
    { seatnumber: "A1", userid: "", setid: "101", Time: null, status: "Booked", screenId: "1" },
    { seatnumber: "A2", userid: "", setid: "102", Time: null, status: "Booked", screenId: "1" },
    { seatnumber: "A3", userid: "", setid: "103", Time: null, status: "Booked", screenId: "1" },
    { seatnumber: "A4", userid: "", setid: "104", Time: null, status: "Booked", screenId: "1" },
    { seatnumber: "A5", userid: "", setid: "105", Time: null, status: "Booked", screenId: "1" },
    { seatnumber: "B1", userid: "", setid: "106", Time: null, status: "Booked", screenId: "1" },
    { seatnumber: "B2", userid: "", setid: "107", Time: null, status: "Booked", screenId: "1" },
    { seatnumber: "B3", userid: "", setid: "108", Time: null, status: "Booked", screenId: "1" },
    { seatnumber: "B4", userid: "", setid: "109", Time: null, status: "Booked", screenId: "1" },
    { seatnumber: "B5", userid: "", setid: "110", Time: null, status: "Booked", screenId: "1" },

    // Screen 2
    { seatnumber: "A1", userid: "", setid: "201", Time: null, status: "avail", screenId: "2" },
    { seatnumber: "A2", userid: "", setid: "202", Time: null, status: "avail", screenId: "2" },
    { seatnumber: "A3", userid: "", setid: "203", Time: null, status: "avail", screenId: "2" },
    { seatnumber: "A4", userid: "", setid: "204", Time: null, status: "avail", screenId: "2" },
    { seatnumber: "A5", userid: "", setid: "205", Time: null, status: "avail", screenId: "2" },
    { seatnumber: "B1", userid: "", setid: "206", Time: null, status: "avail", screenId: "2" },
    { seatnumber: "B2", userid: "", setid: "207", Time: null, status: "avail", screenId: "2" },
    { seatnumber: "B3", userid: "", setid: "208", Time: null, status: "avail", screenId: "2" },
    { seatnumber: "B4", userid: "", setid: "209", Time: null, status: "avail", screenId: "2" },
    { seatnumber: "B5", userid: "", setid: "210", Time: null, status: "avail", screenId: "2" },

    // Screen 3
    { seatnumber: "A1", userid: "", setid: "301", Time: null, status: "avail", screenId: "3" },
    { seatnumber: "A2", userid: "", setid: "302", Time: null, status: "avail", screenId: "3" },
    { seatnumber: "A3", userid: "", setid: "303", Time: null, status: "avail", screenId: "3" },
    { seatnumber: "A4", userid: "", setid: "304", Time: null, status: "avail", screenId: "3" },
    { seatnumber: "A5", userid: "", setid: "305", Time: null, status: "avail", screenId: "3" },
    { seatnumber: "B1", userid: "", setid: "306", Time: null, status: "avail", screenId: "3" },
    { seatnumber: "B2", userid: "", setid: "307", Time: null, status: "avail", screenId: "3" },
    { seatnumber: "B3", userid: "", setid: "308", Time: null, status: "avail", screenId: "3" },
    { seatnumber: "B4", userid: "", setid: "309", Time: null, status: "avail", screenId: "3" },
    { seatnumber: "B5", userid: "", setid: "310", Time: null, status: "avail", screenId: "3" },
  ]
  const [BookingSearts, setBooking]: any = useState();
  const [availsetat, setavailsetat] = useState(1)
  const SetScrren = [{
    sid: 1,
    isallbook: true
  },
  {
    sid: 2,
    isallbook: 0
  },
  {
    sid: 3,
    isallbook: 0
  }]
  let i = SetScrren.filter((check) => check.isallbook == true ? "" : check.sid)
  // console.log(, "i")
  const [Select_screen, setscreen] = useState(i[0].sid)
  useEffect(() => {
    const FilterScrrens = () => {

      const filter_screeSeats = Seats_db.filter((st: any) => Number(st.screenId) == Select_screen)
      // console.log(filter_screeSeats, "filter_screeSeats")
      setBooking(filter_screeSeats)
    }
    FilterScrrens()
  }, [Select_screen])



  const [SeatInfo, setSeatInfo] = useState([{
    avail: 0, booked: 0


  }])
  const Screen_filter_Bokking = () => {
    console.log("BookingSearts" + Select_screen)

    const filter_info_seat = BookingSearts?.filter((infoseat: any) => infoseat.status == "Booked" && infoseat.screenId == Select_screen)
    const filter_info_seat_avail = BookingSearts?.filter((infoseat: any) => infoseat.status == "avail" && infoseat.screenId == Select_screen)
    setSeatInfo([{ avail: filter_info_seat_avail?.length, booked: filter_info_seat?.length }])
    setavailsetat(filter_info_seat_avail)



  }
  // screen wise SeatBooking
  useEffect(() => {

    Screen_filter_Bokking()
  }, [Select_screen, BookingSearts])

  const HandelBookSeat = (seats: any) => {
    // let user_id = 2
    const UpdatedSeats = BookingSearts.map((st: any) =>
      st.setid === seats.setid && st.screenId === seats.screenId
        ? {
          ...st,
          userid: "12",
          status: "Booked",
          Time: new Date()
        }
        : st
    );
    setBooking(UpdatedSeats)
    Screen_filter_Bokking();


  }



  return (

    <>
      <div className="space-y-6">

        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Movie Seat Booking
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Choose your screen and select your seats
          </p>
        </div>

        {/* Screen Tabs */}
        <div className="bg-white border border-gray-200 rounded-xl p-4">
          <h2 className="text-sm font-semibold text-gray-600 mb-3">
            Choose Screen
          </h2>

          <div className="flex gap-3 overflow-x-auto">
            {SetScrren.map((screen) => (
              <button
                key={screen.sid}
                onClick={() => setscreen(screen.sid)}
                className={`px-6 py-3 rounded-lg font-semibold text-sm transition-all whitespace-nowrap  
                  ${screen.isallbook ? "bg-red-500 cursor-not-allowed" : screen.sid == Select_screen ? "bg-blue-600 text-white shadow-md" : " bg-gray-100 text-gray-600 hover:bg-blue-50 hover:text-blue-600"} `}
                title={screen.isallbook ? "These Screen is all Bookes" : ""}
                disabled={screen.isallbook}

              >
                Screen {screen.sid}
              </button>
            ))}
          </div>
        </div>

        {/* Seat Statistics */}
        <div>
          <h2 className="text-lg font-bold text-gray-800 mb-3">
            Screen {Select_screen} Overview
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {SeatInfo?.map((inf: any, idx: number) => (
              <div
                key={idx}
                className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm"
              >
                <div className="text-sm text-gray-500 mb-3">
                  Seat Availability
                </div>

                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-xs text-green-600">Available</p>
                    <h3 className="text-2xl font-bold text-green-600">
                      {inf?.avail}
                    </h3>
                  </div>

                  <div className="h-10 w-px bg-gray-200"></div>

                  <div>
                    <p className="text-xs text-red-600">Booked</p>
                    <h3 className="text-2xl font-bold text-red-600">
                      {inf?.booked}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Seat Selection */}
        <div className="bg-white border border-gray-200 rounded-xl p-5 sm:p-7 shadow-sm">

          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-lg font-bold text-gray-800">
                Select Your Seats
              </h2>
              <p className="text-xs text-gray-500 mt-1" >
                Screen {Select_screen}
              </p>
            </div>
          </div>

          {/* Screen Display */}
          <div className="mb-10">
            <div className="w-3/4 sm:w-1/2 mx-auto">
              <div className="h-2 bg-blue-500 rounded-full shadow-sm"></div>
              <p className="text-center text-xs text-gray-400 mt-2 tracking-widest">
                SCREEN
              </p>
            </div>
          </div>

          {/* Seats */}
          <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-3 justify-items-center">
            {BookingSearts?.map((seats: any) => (
              <button
                key={seats.setid}
                onClick={() => HandelBookSeat(seats)}
                disabled={seats.status === "Booked"}
                title={
                  seats.status === "Booked"
                    ? "Already Booked"
                    : "Available"
                }
                className={`w-10 h-10 sm:w-12 sm:h-12 rounded-lg text-xs sm:text-sm font-semibold border transition-all ${seats.status === "Booked"
                  ? "bg-red-500 border-red-500 text-white cursor-not-allowed"
                  : "bg-green-50 border-green-400 text-green-700 hover:bg-green-500 hover:text-white hover:scale-105"
                  }`}
              >
                {seats.seatnumber}
              </button>
            ))}
          </div>

          {/* Seat Legend */}
          <div className="flex flex-wrap justify-center gap-5 mt-8 pt-5 border-t border-gray-100">

            <div className="flex items-center gap-2 text-xs text-gray-600">
              <span className="w-4 h-4 rounded bg-green-500"></span>
              Available
            </div>

            <div className="flex items-center gap-2 text-xs text-gray-600">
              <span className="w-4 h-4 rounded bg-blue-500"></span>
              Selected
            </div>

            <div className="flex items-center gap-2 text-xs text-gray-600">
              <span className="w-4 h-4 rounded bg-red-500"></span>
              Booked
            </div>

          </div>
        </div>

      </div >
    </>

  )
}

export default Booking