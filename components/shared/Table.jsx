import { DataGrid } from "@mui/x-data-grid";

export const Table = ({ rows, columns }) => {
  return (
    <DataGrid
      rows={rows}
      columns={columns}
      getRowId={(row) => row.uid || row.id}
      initialState={{
        pagination: { paginationModel: { pageSize: 10 } },
      }}
      pageSizeOptions={[10, 25, 50]}
      disableRowSelectionOnClick
      rowHeight={52}
      sx={{
        border: "none",
        "& .MuiDataGrid-columnHeaders": {
          backgroundColor: "#f8fafc",
          color: "#475569",
          fontWeight: 600,
          fontSize: "0.85rem",
          borderBottom: "1px solid #e2e8f0",
        },
        "& .MuiDataGrid-cell": {
          borderBottom: "1px solid #f1f5f9",
        },
      }}
    />
  );
};
