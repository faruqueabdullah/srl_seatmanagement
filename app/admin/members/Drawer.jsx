import { Avatar } from "@mui/material";
import { deepPurple } from "@mui/material/colors";
import { MdClose } from "react-icons/md";

function DrawerMember({
  openDrawer,
  setOpenDrawer,
  selectedMember,
  drawerMode,
  formData,
  setFormData,
  handleSubmit,
  handleResetEdit,
}) {
  if (!selectedMember) return;
  const { name, phone, gender, role, isActive } = selectedMember;
  return (
    <div
      className={`fixed p-3 top-0 bottom-0 left-0 w-72 bg-background z-40 transition-transform duration-300 ease-in-out ${openDrawer ? "translate-x-0" : "-translate-x-full"}`}
    >
      <div className="flex items-center justify-between gap-2 border-b border-b-slate-300 pb-4">
        <div className="flex items-center gap-2">
          <Avatar sx={{ bgcolor: deepPurple[500] }}>FA</Avatar>
          <h1 className="text-lg font-bold">{name}</h1>
        </div>
        <button
          type="button"
          onClick={() => {
            setOpenDrawer(false);
            handleResetEdit();
          }}
          className="p-1 rounded hover:bg-slate-100"
        >
          <MdClose size={22} />
        </button>
      </div>
      {drawerMode === "view" ? (
        <div>
          <div className="flex items-center gap-4 py-1">
            <h2 className="text-[16px] font-semibold">Name : </h2>
            <p className="text-sm text-slate-600">{name}</p>
          </div>
          <div className="flex items-center gap-4 py-1">
            <h2 className="text-[16px] font-semibold">Phone : </h2>
            <p className="text-sm text-slate-600">{phone}</p>
          </div>
          <div className="flex items-center gap-4 py-1">
            <h2 className="text-[16px] font-semibold">Gender : </h2>
            <p className="text-sm text-slate-600">{gender}</p>
          </div>
          <div className="flex items-center gap-4 py-1">
            <h2 className="text-[16px] font-semibold">Role : </h2>
            <p className="text-sm text-slate-600">{role}</p>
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
      ) : (
        <form action="" onSubmit={handleSubmit}>
          <div className="flex items-center gap-2 py-1">
            <label
              htmlFor="name"
              className="text-[16px] font-semibold shrink-0"
            >
              Name :{" "}
            </label>
            <input
              id="name"
              type="text"
              value={formData.name}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, name: e.target.value }))
              }
              className="text-sm text-slate-600 border px-1 py-0.5 rounded w-full"
            />
          </div>
          <div className="flex items-center gap-2 py-1">
            <label
              htmlFor="phone"
              className="text-[16px] font-semibold shrink-0"
            >
              Phone :{" "}
            </label>
            <input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, phone: e.target.value }))
              }
              className="text-sm text-slate-600 border px-1 py-0.5 rounded w-full"
            />
          </div>
          <div className="flex items-center gap-2 py-1">
            <label
              htmlFor="gender"
              className="text-[16px] font-semibold shrink-0"
            >
              Gender :{" "}
            </label>
            <input
              id="gender"
              type="text"
              value={formData.gender}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, gender: e.target.value }))
              }
              className="text-sm text-slate-600 border px-1 py-0.5 rounded w-full"
            />
          </div>
          <div className="flex items-center justify-center gap-2 mt-5">
            <button
              type="button"
              onClick={() => {
                handleResetEdit();
                setOpenDrawer(false);
              }}
              className="px-3 py-1.5 bg-red-400 rounded "
            >
              cancel
            </button>
            <button type="submit" className="px-3 py-1.5 bg-green-400 rounded">
              {" "}
              Save Changes
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default DrawerMember;
