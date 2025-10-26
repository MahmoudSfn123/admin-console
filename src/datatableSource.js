export const userColumns = [
  { field: "id", headerName: "ID", width: 70 },
  {
    field: "user",
    headerName: "Avatar",
    width: 100,
    renderCell: (params) => {
      return (
        <div className="cellWithImg">
          <img className="cellImg" src={params.row.img} alt="avatar" />
        </div>
      );
    },
  },
  { field: "username", headerName: "Username", width: 150 },
  { field: "address", headerName: "Address", width: 200 },
  { field: "email", headerName: "Email", width: 200 },
  { field: "role", headerName: "Role", width: 100,
    renderCell: (params) => {
      return (
        <div className={`cellWithRole ${params.row.role}`}>
          {params.row.role}
        </div>
      );
    },
   },
  // {
  //   field: "status",
  //   headerName: "Status",
  //   width: 120,
  //   renderCell: (params) => {
  //     return (
  //       <div className={`cellWithStatus ${params.row.status}`}>
  //         {params.row.status}
  //       </div>
  //     );
  //   },
  // },
];
