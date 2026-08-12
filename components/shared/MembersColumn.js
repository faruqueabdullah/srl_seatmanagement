import { FiEye, FiEdit3, FiUserX, FiUserCheck } from "react-icons/fi";

export const getMemberColumns = ({ onView, onEdit, onToggleStatus, setOpenDrawer, setDrawerMode }) => [
  {
    field: "name",
    headerName: "Member Name",
    // flex: 1.5,
    minWidth: 150,
    renderCell: (params) => (
      <span className="font-semibold text-slate-800">{params.value}</span>
    ),
  },
  {
    field: "phone",
    headerName: "Phone Number",
    flex: 1,
    minWidth: 120,
    renderCell: (params) => (
      <span className="font-mono text-slate-600 text-xs">{params.value}</span>
    ),
  },
  {
    field: "gender",
    headerName: "Gender",
    flex: 0.8,
    minWidth: 80,
  },
  {
    field: "role",
    headerName: "Role",
    flex: 0.9,
    minWidth: 110,
    renderCell: (params) => (
      <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-slate-100 ${params.value === "admin" ? 'text-purple-600' : 'text-slate-700'}`}>
        {params.value}
      </span>
    ),
  },
  {
    field: "status",
    headerName: "Status",
    flex: 1,
    minWidth: 100,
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
    field: "createdAt",
    headerName: "Created At",
    flex: 1,
    minWidth: 130,
    renderCell: (params) => {
      const date =  new Date(params.row.createdAt).toLocaleDateString()
      // const localDate = date?.toLocaleDateString('en-IN')
      return <span className="text-slate-500 text-xs">{date}</span>
    },
  },
  {
    field: "actions",
    headerName: "Actions",
    flex: 1.2,
    minWidth: 150,
    sortable: false,
    filterable: false,
    renderCell: (params) => {
      const isActive = params.row.isActive

      return (
        <div className="flex items-center gap-1 h-full">
          {/* View Button */}
          <button
            onClick={() => {
              onView && onView(params.row)
              setOpenDrawer(true)
              setDrawerMode('view')
            }}
            title="View Details"
            className="p-1.5 text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
          >
            <FiEye className="text-base" />
          </button>

          {/* Edit Button */}
          <button
            onClick={() => {onEdit && onEdit(params.row)
              setOpenDrawer(true)
              setDrawerMode("edit")
            }}
            title="Edit Member"
            className="p-1.5 text-slate-600 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-colors"
          >
            <FiEdit3 className="text-base" />
          </button>

          {/* Toggle Inactivate / Activate Button */}
          <button
            onClick={() => onToggleStatus && onToggleStatus(params.row)}
            title={isActive ? "Deactivate Member" : "Activate Member"}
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