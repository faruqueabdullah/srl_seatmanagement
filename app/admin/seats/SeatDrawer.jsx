import { MdClose } from "react-icons/md";

function SeatDrawer({
  openDrawer,
  setOpenDrawer,
  selectedSeat,
}) {
  if (!selectedSeat) return;
  console.log(selectedSeat)
  const { seatNumber, cabin, gender, isActive } = selectedSeat;
  return (
    <div
      className={`fixed p-3 top-0 bottom-0 left-0 w-72 bg-background z-40 transition-transform duration-300 ease-in-out ${openDrawer ? "translate-x-0" : "-translate-x-full"}`}
    >
      <div className="flex items-center justify-between gap-2 border-b border-b-slate-300 pb-4">
        <div className="flex items-center gap-2">
          <h1 className="text-lg font-bold">Seat details</h1>
        </div>
        <button
          type="button"
          onClick={() => {
            setOpenDrawer(false);
            // handleResetEdit();
          }}
          className="p-1 rounded hover:bg-slate-100"
        >
          <MdClose size={22} />
        </button>
      </div>

      <div>
        <div className="flex items-center gap-4 py-1">
          <h2 className="text-[16px] font-semibold">Seat : </h2>
          <p className="text-sm text-slate-600">{seatNumber}</p>
        </div>
        <div className="flex items-center gap-4 py-1">
          <h2 className="text-[16px] font-semibold">Cabin : </h2>
          <p className="text-sm text-slate-600">{cabin}</p>
        </div>
        <div className="flex items-center gap-4 py-1">
          <h2 className="text-[16px] font-semibold">Gender : </h2>
          <p className="text-sm text-slate-600">{gender}</p>
        </div>
        <div className="flex items-center gap-4 py-1">
          <h2 className="text-[16px] font-semibold">Status : </h2>
          <div className="text-sm text-slate-600">
            {isActive ? (
              <div className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                Active
              </div>
            ) : (
              <div className="bg-rose-50 text-rose-700 border border-rose-200 px-2.5 py-0.5 rounded-full">
                Inactive
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default SeatDrawer;
