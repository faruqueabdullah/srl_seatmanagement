import { Avatar } from "@mui/material";
import { deepPurple } from "@mui/material/colors";
import React from "react";
import { MdClose } from "react-icons/md";

function AddmemberDrawer({
  openAddmemberDrawer,
  setOpenAddmemberDrawer,
  formData,
  setFormData,
  handleSubmit,
  resetAddMemberFormData,
  loading,
}) {
  return (
    <div
      className={`fixed p-3 top-0 bottom-0 left-0 w-72 bg-background z-40 transition-transform duration-300 ease-in-out ${openAddmemberDrawer ? "translate-x-0" : "-translate-x-full"}`}
    >
      <div className="flex items-center justify-between gap-2 border-b border-b-slate-300 pb-4">
        <div className="flex items-center gap-2">
          <Avatar sx={{ bgcolor: deepPurple[500] }}>FA</Avatar>
          <h1 className="text-lg font-bold">{name}</h1>
        </div>
        <button
          type="button"
          onClick={() => {
            setOpenAddmemberDrawer(false);
            resetAddMemberFormData();
          }}
          className="p-1 rounded hover:bg-slate-100"
        >
          <MdClose size={22} />
        </button>
      </div>
      <form action="" onSubmit={handleSubmit}>
        <div className="flex items-center gap-2 py-1">
          <label htmlFor="name" className="text-[16px] font-semibold shrink-0">
            Name :{" "}
          </label>
          <input
            id="name"
            type="text"
            placeholder="John Doe"
            value={formData.name}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, name: e.target.value }))
            }
            className="text-sm text-slate-600 border px-1 py-0.5 rounded w-full"
          />
        </div>
        <div className="flex items-center gap-2 py-1">
          <label htmlFor="email" className="text-[16px] font-semibold shrink-0">
            Email :{" "}
          </label>
          <input
            id="email"
            type="email"
            placeholder="john@gmail.com"
            value={formData.email}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, email: e.target.value }))
            }
            className="text-sm text-slate-600 border px-1 py-0.5 rounded w-full"
          />
        </div>
        <div className="flex items-center gap-2 py-1">
          <label htmlFor="phone" className="text-[16px] font-semibold shrink-0">
            Phone :{" "}
          </label>
          <input
            id="phone"
            type="tel"
            placeholder="9876543210"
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
          <select
            name="gender"
            id="gender"
            value={formData.gender}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, gender: e.target.value }))
            }
            className="text-sm text-slate-600 border px-1 py-0.5 rounded w-full"
          >
            <option value="" disabled>Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>
        <div className="flex items-center gap-2 py-1">
          <label htmlFor="password" className="text-[16px] font-semibold shrink-0">
            Password :{" "}
          </label>
          <input
            id="password"
            type="password"
            placeholder="*********"
            value={formData.password}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, password: e.target.value }))
            }
            className="text-sm text-slate-600 border px-1 py-0.5 rounded w-full"
          />
        </div>
        <div className="flex items-center justify-center gap-2 mt-5">
          <button
            type="button"
            onClick={() => {
              resetAddMemberFormData();
              setOpenAddmemberDrawer(false);
            }}
            className="px-3 py-1.5 bg-red-400 rounded w-full"
          >
            cancel
          </button>
          <button type="submit" className="px-3 py-1.5 bg-green-400 rounded w-full">
            {" "}
            {loading ? '...Adding': 'Add Member'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddmemberDrawer;
