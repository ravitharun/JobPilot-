// import React from 'react'

import { useState } from "react"

function AdminBooking() {
    // const Default_Screen = []

    const [user_screen, setUsersc] = useState("")
    const [AddTotalseats, setTotalseats] = useState<any>("")
    const [totalRows, settotalRows] = useState("")
    const [PerRow, setPerRow] = useState(
        ""
    )
    const [screen, SetScreen] = useState<any>([])
    const [isscreen, setiscreen] = useState(false)
    const handelAddNewScreen = () => {
        setiscreen((prev) => !prev)

    }
    const HandleAddScreen = () => {

        SetScreen([...screen, {
            Screen_number: user_screen,
            TotalSeats: Number(AddTotalseats) || 0,
            seat_PerRow: Number(PerRow),
            TotalRows: totalRows
        }])

    }

    const HandelSave = (TotalRows: any, seat_PerRow: any) => {
        const seatBooking: any = [];

        Array.from({ length: TotalRows }).map((_, rowIndex) => {

            Array.from({ length: seat_PerRow }).map((_, seatIndex) => {

                seatBooking.push({
                    adminId: 1,
                    userId: null,
                    showDate: new Date().toISOString().split("T")[0],
                    brandId: 1,
                    branchId: 1,
                    screenId: 1,
                    showId: 1,

                    seatNumber: `${String.fromCharCode(65 + rowIndex)}${seatIndex + 1}`,
                    seatStatus: "AVAILABLE",

                    lockedBy: null,
                    lockedAt: null,
                    lockExpiresAt: null,

                    paymentStatus: "PENDING",
                    bookingDate: null
                });

            });
        });

        console.log(seatBooking);
    };

    let admin_search = "h101"

    const HandelDelete = (Screen_num: any) => {
        console.log(Screen_num)
        console.log(screen)
        const Filter_screen = screen.filter((rmv: any) => rmv?.Screen_number != Screen_num.Screen_number)
        console.log(Filter_screen)
        SetScreen(Filter_screen)
    }
    return (

        <>
            <div className="min-h-screen bg-slate-950 text-white p-6 md:p-10">
                <div className="max-w-6xl mx-auto">

                    {/* Header */}
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10">
                        <div>
                            <p className="text-sm text-blue-400 font-medium mb-2">
                                CINEMA MANAGEMENT
                            </p>
                            <h1 className="text-3xl font-bold">Admin Panel</h1>
                            <p className="text-slate-400 mt-2">
                                Manage screens and seating configurations
                            </p>
                        </div>

                        <button
                            onClick={handelAddNewScreen}
                            className="bg-blue-600 hover:bg-blue-500 px-6 py-3 rounded-xl font-semibold flex items-center gap-2 transition shadow-lg shadow-blue-900/20"
                        >
                            <span className="text-xl">+</span>
                            Add New Screen
                        </button>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
                        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
                            <p className="text-slate-400 text-sm">Screen Management</p>
                            <h2 className="text-2xl font-bold mt-2">Manage Screens</h2>
                            <p className="text-slate-500 text-sm mt-1">
                                Add and configure cinema halls
                            </p>
                        </div>

                        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
                            <p className="text-slate-400 text-sm">Seating Configuration</p>
                            <h2 className="text-2xl font-bold mt-2">Seat Allocation</h2>
                            <p className="text-slate-500 text-sm mt-1">
                                Set the total seats for each screen
                            </p>
                        </div>
                    </div>

                    {/* Add Screen Form */}
                    {isscreen && (
                        <div className="max-w-xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-2xl mb-8">

                            <div className="flex justify-between items-center mb-7">
                                <div>
                                    <h2 className="text-xl font-bold">Add New Screen</h2>
                                    <p className="text-sm text-slate-400 mt-1">
                                        Enter your cinema screen details
                                    </p>
                                </div>

                                <button
                                    onClick={() => setiscreen(false)}
                                    className="text-slate-400 hover:text-white text-2xl"
                                >
                                    ×
                                </button>
                            </div>

                            <div className="space-y-5">
                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-2">
                                        Screen Number
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="e.g. Screen 01"
                                        onChange={(e) => setUsersc(e.target.value)}
                                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-2">
                                        Total Seats
                                    </label>
                                    <input
                                        type="number"
                                        placeholder="Total seats"
                                        readOnly
                                        value={Number(totalRows || 0) * Number(PerRow || 0)}
                                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 outline-none cursor-not-allowed"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-2">
                                        Total  Row's
                                    </label>
                                    <input
                                        type="number"
                                        placeholder="e.g. 10"
                                        onChange={(e) => settotalRows(e.target.value)}
                                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-2">
                                        Seat Per Row
                                    </label>
                                    <input
                                        type="number"
                                        placeholder="e.g. 120"
                                        onChange={(e) => setPerRow(e.target.value)}
                                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition"
                                    />
                                </div>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-3 mt-8">
                                <button
                                    onClick={() => setiscreen(false)}
                                    className="flex-1 border border-slate-700 hover:bg-slate-800 px-5 py-3 rounded-xl font-medium transition"
                                >
                                    Cancel
                                </button>

                                <button
                                    onClick={HandleAddScreen}
                                    className="flex-1 bg-blue-600 hover:bg-blue-500 px-5 py-3 rounded-xl font-semibold transition"
                                >
                                    Save Screen
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Empty State */}
                    {!isscreen && (
                        <div className="bg-slate-900 border border-dashed border-slate-700 rounded-2xl py-16 px-6 text-center">
                            <div className="text-5xl mb-5">🎬</div>
                            <h2 className="text-xl font-bold">Manage Your Cinema Screens</h2>
                            <p className="text-slate-400 text-sm mt-2 max-w-md mx-auto">
                                Create a screen to start configuring seats and managing movie ticket bookings.
                            </p>
                            <button
                                onClick={handelAddNewScreen}
                                className="mt-6 bg-blue-600 hover:bg-blue-500 px-6 py-3 rounded-xl font-semibold transition"
                            >
                                + Create First Screen
                            </button>
                        </div>
                    )}

                </div>
                <div>
                    Seat's View
                    <div>
                        {screen.map((sc: any, idx: Number | any) => (



                            <div className="bg-slate-950 p-6 md:p-10 rounded-2xl text-white">

                                {/* Header */}
                                <div className="text-center mb-8">
                                    <h2 className="text-2xl font-bold">Screen Seat Layout's-{sc.Screen_number}</h2>
                                    <p className="text-slate-400 text-sm mt-2">
                                        Configure your cinema seating arrangement
                                    </p>
                                </div>

                                {/* Cinema Screen */}
                                <div className="max-w-md mx-auto mb-12 text-center">
                                    <div className="h-2 bg-blue-500 rounded-full shadow-lg shadow-blue-500/40"></div>
                                    <p className="text-xs text-slate-400 mt-3 tracking-[0.3em]">
                                        SCREEN THIS WAY
                                    </p>
                                </div>

                                {/* Seat Layout */}
                                <div className="flex flex-col items-center gap-4 overflow-x-auto">
                                    {Array.from({ length: sc.TotalRows }).map((_, rowIndex) => (
                                        <div key={rowIndex} className="flex items-center gap-4">

                                            {/* Row Label */}
                                            <span className="text-sm text-slate-400 w-5 font-semibold">
                                                {String.fromCharCode(65 + rowIndex)}
                                            </span>

                                            {/* Seats */}
                                            <div className="flex flex-wrap justify-center gap-3">
                                                {Array.from({ length: sc.seat_PerRow }).map((_, seatIndex) => (
                                                    <div
                                                        key={seatIndex}
                                                        className={`w-9 h-9 sm:w-11 sm:h-11 rounded-t-xl rounded-b-md bg-emerald-500 hover:bg-emerald-400 cursor-pointer flex items-center justify-center text-xs font-bold text-white shadow-md transition-all hover:-translate-y-1 ${admin_search.toUpperCase() == String.fromCharCode(65 + rowIndex) + seatIndex + 1 ? "bg-red-500" : ""}`}
                                                        title={`Seat ${String.fromCharCode(65 + rowIndex)}${seatIndex + 1}`}
                                                    >
                                                        {/* {seatIndex + 1} */}


                                                        {String.fromCharCode(65 + rowIndex) + seatIndex + 1}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                    {/* <button>Save</button> */}
                                    <div className="flex justify-end mt-8">
                                        <button
                                            onClick={() => HandelSave(sc.TotalRows, sc.seat_PerRow)}
                                            className="bg-blue-600 hover:bg-blue-500 text-white
        px-9 py-3 rounded-xl font-semibold shadow-lg 
        transition-all"
                                        >
                                            Save Seat Layout
                                        </button>
                                        <button
                                            onClick={() => HandelDelete(sc)}
                                            className="bg-red-600 hover:bg-red-200 text-white
        px-8 py-3 rounded-xl font-semibold shadow-lg
        transition-all"
                                        >
                                            Delete Seat Layout
                                        </button>
                                    </div>
                                </div>

                                {/* Legend */}
                                <div className="flex flex-wrap justify-center gap-6 mt-10 text-sm">
                                    <div className="flex items-center gap-2">
                                        <div className="w-4 h-4 bg-emerald-500 rounded"></div>
                                        <span className="text-slate-300">Available</span>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <div className="w-4 h-4 bg-red-500 rounded"></div>
                                        <span className="text-slate-300">Unavailable</span>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <div className="w-4 h-4 bg-yellow-500 rounded"></div>
                                        <span className="text-slate-300">Premium</span>
                                    </div>
                                </div>

                            </div>

                        ))}
                    </div>

                </div>
            </div >
        </>



    )
}

export default AdminBooking