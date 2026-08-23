import { FiEye, FiEdit3, FiUserX, FiUserCheck } from "react-icons/fi";
// { onView, onEdit, onToggleStatus, setOpenDrawer, setDrawerMode }
export const getSeatColumns = ({onToggleStatus, onView, setOpenDrawer}) => [
  {
    field: "seatNumber",
    headerName: "Seats",
    flex: 0.8,
    minWidth: 120,
    renderCell: (params) => (
      <span className="font-semibold text-slate-800">{params.value}</span>
    ),
  },
  {
    field: "gender",
    headerName: "Gender",
    flex: 0.8,
    minWidth: 80,
  },
  {
    field: "cabin",
    headerName: "Cabin",
    flex: 0.8,
    minWidth: 80,
    renderCell: (params) => (
      <span className="font-mono text-slate-600 text-xs">{params.value}</span>
    ),
  },

  {
    field: "status",
    headerName: "Status",
    flex: 1,
    minWidth: 80,
    renderCell: (params) => {
      const isActive = params.row.isActive
      return (
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${isActive
            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
            : "bg-rose-50 text-rose-700 border border-rose-200"
            }`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${isActive ? "bg-emerald-500" : "bg-rose-500"
              }`}
          />
          {isActive ? "Active" : "Inactive"}
        </span>
      );
    },
  },
  {
    field: "actions",
    headerName: "Actions",
    flex: 1.5,
    minWidth: 100,
    sortable: false,
    filterable: false,
    renderCell: (params) => {
      const isActive = params.row.isActive

      return (
        <div className="flex items-center gap-2 h-full">
          {/* View Button */}
          <button
            onClick={() => {
              onView && onView(params.row)
              setOpenDrawer(true)
              // setDrawerMode('view')
            }}
            title="View Details"
            className="p-1.5 text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
          >
            <FiEye className="text-base" />
          </button>

          {/* Edit Button */}
          <button
            // onClick={() => {onEdit && onEdit(params.row)
            //   setOpenDrawer(true)
            //   setDrawerMode("edit")
            // }}
            title="Edit Seat"
            className="p-1.5 text-slate-600 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-colors"
          >
            <FiEdit3 className="text-base" />
          </button>

          {/* Toggle Inactivate / Activate Button */}
          <button
          onClick={() => onToggleStatus && onToggleStatus(params.row)}
          title={isActive ? "Deactivate Seat" : "Activate Seat"}
          className={`p-1.5 rounded-lg transition-colors ${isActive
              ? "text-slate-600 hover:text-rose-600 hover:bg-rose-50"
              : "text-slate-600 hover:text-emerald-600 hover:bg-emerald-50"
            }`}
          >
            {isActive ? (
              <FiUserX className="text-base" />
            ) : (
              <FiUserCheck className="text-base" />
            )}
          </button>
        </div>
      );
    },
  },
];