"use client";
import PageHeader from "@/components/shared/PageHeader";
import { getSeatColumns } from "@/components/shared/SeatsColumn";
import { Table } from "@/components/shared/Table";
import { fetchAllSeats, updateSeatData } from "@/services/seatServices";

import { useEffect, useMemo, useState } from "react";
import SeatDrawer from "./SeatDrawer";
import { initializeNewBooking } from "@/services/bookingServices";

function Seats() {
  const [seatList, setSeatList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [toggleStatus, setToggleStatus] = useState(null);
  const [openDrawer, setOpenDrawer] = useState(false);
  const [selectedSeat, setSelectedSeat] = useState(null);

  useEffect(() => {
    const getAllSeats = async () => {
      try {
        setLoading(true);
        const seats = await fetchAllSeats();
        setSeatList(seats);
      } catch (error) {
        console.log(error.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };
    getAllSeats();
  }, []);

  const handleToggleStatus = async (seat) => {
    setToggleStatus(seat);
  };

  const handleView = (seat) => {
    setSelectedSeat(seat);
  };

  const columns = useMemo(
    () =>
      getSeatColumns({
        onToggleStatus: handleToggleStatus,
        onView: handleView,
        setOpenDrawer: setOpenDrawer,
      }),
    [],
  );

  const handleConfirmtoggleStatus = async () => {
    try {
      const { id, isActive } = toggleStatus;
      await updateSeatData(id, { isActive: !isActive });

      // updating the UI immediately
      setSeatList((prev) =>
        prev.map((seat) =>
          seat.id === id ? { ...seat, isActive: !isActive } : seat,
        ),
      );

      setToggleStatus(null);
    } catch (error) {
      console.log(error.message);
    }
  };


  // console.log(toggleStatus);

  // offline payments
  const creatNewBooking = async () => {
    const bookingData = {
      userId: "MZbiqYPhK6guqCHSNTaYlVhE2253",
      seatId: "B-20",
      lockerId: null,

      selectedShifts: ["day"],

      bookingSource: "offline",

      durationDays: 30,

      startDate: "2026-03-15T00:00:00.000Z",
      expiryDate: "2026-03-15T23:59:59.999Z",

      paymentStatus: "paid",
      paymentMethod: "cash",

      totalAmount: 1,
    };
    try {
      const result = await initializeNewBooking(bookingData);
      console.log(result);
    } catch (error) {
      console.log(error.message);
    }
  };

  // online payments
  const getPaymentId = async () => {
    const response = await fetch("/api/payments/create-order", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        selectedShifts: ["day","night"],
        lockerId: "L-03",
      }),
    });

    const data = await response.json();

    console.log(data);
  };

  if (loading) return <div>...Loading </div>;
  return (
    <>
      <div className="max-h-[calc(100vh-69px)] overflow-y-auto w-full bg-white border border-slate-200 shadow-sm p-4">
        <button className="border p-2" onClick={creatNewBooking}>
          {" "}
          Get payments
        </button>
        <PageHeader
          title={"Seats"}
          description={"Manage all seats"}
          action={""}
        />

        <Table rows={seatList} columns={columns} />

        {toggleStatus && (
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-20 flex justify-center items-center">
            <div className="w-84 rounded-sm p-5 border bg-white">
              <p>
                Are you sure want to{" "}
                {toggleStatus.isActive ? "deactivate" : "activate"}{" "}
                {toggleStatus.seatNumber} ?
              </p>
              <div className="flex items-center justify-center gap-4 mt-5">
                <button
                  onClick={() => setToggleStatus(null)}
                  className="px-3 py-1.5 bg-red-400 rounded "
                >
                  cancel
                </button>
                <button
                  onClick={handleConfirmtoggleStatus}
                  className="px-3 py-1.5 bg-green-400 rounded"
                >
                  {" "}
                  {toggleStatus.isActive ? "deactivate" : "activate"}
                </button>
              </div>
            </div>
          </div>
        )}

        {selectedSeat && (
          <SeatDrawer
            openDrawer={openDrawer}
            setOpenDrawer={setOpenDrawer}
            setSelectedSeat={setSelectedSeat}
            selectedSeat={selectedSeat}
          />
        )}
      </div>
    </>
  );
}

export default Seats;
