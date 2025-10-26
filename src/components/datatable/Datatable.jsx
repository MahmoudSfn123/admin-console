import React, { useState, useEffect } from "react";
import { DataGrid } from "@mui/x-data-grid";
import { 
  Pagination, 
  PaginationItem, 
  Box, 
  Typography,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button
} from "@mui/material";
import {
  FirstPage,
  LastPage,
  NavigateBefore,
  NavigateNext,
  Warning
} from "@mui/icons-material";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { userColumns } from "./../../datatableSource";
import "./datatable.scss";
import { Link } from "react-router-dom";

// Custom Pagination Component
const CustomPagination = ({ 
  page, 
  pageCount, 
  rowCount, 
  pageSize, 
  onPageChange 
}) => {
  const startRow = page * pageSize + 1;
  const endRow = Math.min((page + 1) * pageSize, rowCount);

  return (
    <Box 
      sx={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between',
        padding: '8px 16px',
        borderTop: '1px solid #e0e0e0'
      }}
    >
      {/* Results Info */}
      <Typography variant="body2" color="text.secondary">
        Showing {startRow}-{endRow} of {rowCount} results
      </Typography>

      {/* Custom Pagination Controls */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        {/* First Page Button */}
        <IconButton
          onClick={() => onPageChange(0)}
          disabled={page === 0}
          size="medium"
          sx={{
            backgroundColor: '#fff',
            border: page === 0 ? '1px solid #ccc' : '1px solid darkblue',
            borderRadius: '5px',
            minWidth: '80px',
            height: '45px',
            fontSize: '14px',
            fontWeight: '400',
            color: page === 0 ? '#616161' : 'darkblue',
            textAlign: 'center',
            cursor: page === 0 ? 'not-allowed' : 'pointer',
            '&:hover': { 
              backgroundColor: page === 0 ? '#fff' : 'rgba(0,0,139,0.05)',
              borderColor: page === 0 ? '#ccc' : 'darkblue'
            },
            '&:disabled': {
              color: '#616161',
              borderColor: '#ccc',
              cursor: 'not-allowed'
            }
          }}
        >
          <FirstPage sx={{ mr: 0.5, fontSize: '16px' }} />
          First
        </IconButton>

        {/* Previous Page Button */}
        <IconButton
          onClick={() => onPageChange(page - 1)}
          disabled={page === 0}
          size="medium"
          sx={{
            backgroundColor: '#fff',
            border: page === 0 ? '1px solid #ccc' : '1px solid darkblue',
            borderRadius: '5px',
            minWidth: '90px',
            height: '45px',
            fontSize: '14px',
            fontWeight: '400',
            color: page === 0 ? '#616161' : 'darkblue',
            textAlign: 'center',
            cursor: page === 0 ? 'not-allowed' : 'pointer',
            '&:hover': { 
              backgroundColor: page === 0 ? '#fff' : 'rgba(0,0,139,0.05)',
              borderColor: page === 0 ? '#ccc' : 'darkblue'
            },
            '&:disabled': {
              color: '#616161',
              borderColor: '#ccc',
              cursor: 'not-allowed'
            }
          }}
        >
          <NavigateBefore sx={{ mr: 0.5, fontSize: '16px' }} />
          Previous
        </IconButton>

        {/* Page Info */}
        <Box sx={{ 
          mx: 2, 
          px: 2, 
          py: 1, 
          backgroundColor: '#f8f9fa',
          border: '1px solid #616161',
          borderRadius: '5px',
          minWidth: '120px',
          textAlign: 'center',
          height: '45px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <Typography variant="body2" sx={{ fontWeight: '400', color: '#616161' }}>
            Page {page + 1} of {pageCount}
          </Typography>
        </Box>

        {/* Next Page Button */}
        <IconButton
          onClick={() => onPageChange(page + 1)}
          disabled={page >= pageCount - 1}
          size="medium"
          sx={{
            backgroundColor: '#fff',
            border: page >= pageCount - 1 ? '1px solid #ccc' : '1px solid darkblue',
            borderRadius: '5px',
            minWidth: '80px',
            height: '45px',
            fontSize: '14px',
            fontWeight: '400',
            color: page >= pageCount - 1 ? '#616161' : 'darkblue',
            textAlign: 'center',
            cursor: page >= pageCount - 1 ? 'not-allowed' : 'pointer',
            '&:hover': { 
              backgroundColor: page >= pageCount - 1 ? '#fff' : 'rgba(0,0,139,0.05)',
              borderColor: page >= pageCount - 1 ? '#ccc' : 'darkblue'
            },
            '&:disabled': {
              color: '#616161',
              borderColor: '#ccc',
              cursor: 'not-allowed'
            }
          }}
        >
          Next
          <NavigateNext sx={{ ml: 0.5, fontSize: '16px' }} />
        </IconButton>

        {/* Last Page Button */}
        <IconButton
          onClick={() => onPageChange(pageCount - 1)}
          disabled={page >= pageCount - 1}
          size="medium"
          sx={{
            backgroundColor: '#fff',
            border: page >= pageCount - 1 ? '1px solid #ccc' : '1px solid darkblue',
            borderRadius: '5px',
            minWidth: '70px',
            height: '45px',
            fontSize: '14px',
            fontWeight: '400',
            color: page >= pageCount - 1 ? '#616161' : 'darkblue',
            textAlign: 'center',
            cursor: page >= pageCount - 1 ? 'not-allowed' : 'pointer',
            '&:hover': { 
              backgroundColor: page >= pageCount - 1 ? '#fff' : 'rgba(0,0,139,0.05)',
              borderColor: page >= pageCount - 1 ? '#ccc' : 'darkblue'
            },
            '&:disabled': {
              color: '#616161',
              borderColor: '#ccc',
              cursor: 'not-allowed'
            }
          }}
        >
          Last
          <LastPage sx={{ ml: 0.5, fontSize: '16px' }} />
        </IconButton>
      </Box>
    </Box>
  );
};

const Datatable = () => {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(0);
  const [rowCount, setRowCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [deleteDialog, setDeleteDialog] = useState({ 
    open: false, 
    id: null, 
    username: '' 
  });
  const pageSize = 5;

  useEffect(() => {
    fetchUsers();
  }, [page]);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      // Use _start and _limit instead of _page and _limit for better compatibility
      const startIndex = page * pageSize;
      const response = await fetch(
        `http://localhost:3001/users?_start=${startIndex}&_limit=${pageSize}`
      );
      
      const users = await response.json();
      
      // Get total count from header or fallback methods
      let total = response.headers.get("X-Total-Count");
      
      if (!total) {
        // Fallback: fetch all users to get total count
        try {
          const allUsersResponse = await fetch('http://localhost:3001/users');
          const allUsers = await allUsersResponse.json();
          total = allUsers.length;
        } catch (fallbackError) {
          console.warn("Could not fetch total count, estimating from current data");
          // If we got exactly pageSize items, assume there might be more
          total = users.length === pageSize ? (page + 1) * pageSize + 1 : (page * pageSize) + users.length;
        }
      }
      
      setRowCount(Number(total) || users.length);
      
      const usersWithId = users.map((user) => ({
        id: user.id,
        username: user.username,
        email: user.email,
        address: user.address,
        role: user.role,
        status: user.status || "active",
        img: user.img 
          ? `/assets/person/${user.img}` 
          : "/assets/person/DefaultProfile.jpg",
      }));
      
      setData(usersWithId);
      
      console.log(`Page ${page + 1}: Fetched ${users.length} users (start index: ${startIndex}), total count: ${total}`);
      console.log('User IDs on this page:', users.map(u => u.id));
    } catch (error) {
      console.error("Failed to fetch users:", error);
      toast.error("Failed to load users. Please try again.");
      // Set some default values to prevent breaking
      setRowCount(0);
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteClick = (id, username) => {
    setDeleteDialog({ open: true, id, username });
  };

  const handleDeleteConfirm = async () => {
    const { id, username } = deleteDialog;
    setDeleteDialog({ open: false, id: null, username: '' });

    try {
      await fetch(`http://localhost:3001/users/${id}`, {
        method: "DELETE",
      });
      
      // Show success toast
      toast.success(
        <div>
          <strong>User Deleted!</strong>
          <div style={{ fontSize: '13px', marginTop: '4px' }}>
            {username} has been removed successfully
          </div>
        </div>,
        {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
        }
      );
      
      // Refresh data after delete
      fetchUsers();
      
      // If current page becomes empty and it's not the first page, go to previous page
      if (data.length === 1 && page > 0) {
        setPage(page - 1);
      }
    } catch (error) {
      console.error("Failed to delete user:", error);
      toast.error("Failed to delete user. Please try again.", {
        position: "top-right",
        autoClose: 3000,
      });
    }
  };

  const handleDeleteCancel = () => {
    setDeleteDialog({ open: false, id: null, username: '' });
  };

  const actionColumn = [
    {
      field: "action",
      headerName: "Action",
      width: 200,
      renderCell: (params) => {
        return (
          <div className="cellAction">
            <Link 
              to={`/users/${params.row.id}`} 
              style={{ textDecoration: "none" }}
            >
              <div className="viewButton">View</div>
            </Link>
            <div
              className="deleteButton"
              onClick={() => handleDeleteClick(params.row.id, params.row.username)}
            >
              Delete
            </div>
          </div>
        );
      },
    },
  ];

  const pageCount = Math.max(1, Math.ceil(rowCount / pageSize));

  console.log(`Debug: rowCount=${rowCount}, pageSize=${pageSize}, pageCount=${pageCount}, currentPage=${page + 1}`);

  return (
    <div className="datatable">
      {/* Toast Container */}
      <ToastContainer />

      <div className="datatableTitle">
        <span>Add New User</span>
        <Link to="/users/new" style={{ textDecoration: "none" }}>
          <span className="link">Add New</span>
        </Link>
      </div>

      <DataGrid
        className="datagrid"
        rows={data}
        columns={userColumns.concat(actionColumn)}
        autoHeight
        paginationModel={{ page, pageSize }}
        onPaginationModelChange={(model) => setPage(model.page)}
        rowCount={rowCount}
        paginationMode="server"
        loading={loading}
        checkboxSelection
        hideFooterPagination
        disableColumnMenu
        disableColumnSelector
        disableDensitySelector
        sx={{
          '& .MuiDataGrid-footerContainer': {
            display: 'none'
          },
          '& .MuiDataGrid-main': {
            '& .MuiDataGrid-columnHeaders': {
              borderBottom: '1px solid #e0e0e0'
            },
            '& .MuiDataGrid-virtualScroller': {
              marginBottom: 0
            }
          },
          '& .MuiDataGrid-root': {
            border: 'none'
          },
          '& .MuiDataGrid-cell': {
            borderBottom: '1px solid #f0f0f0'
          },
          '& .MuiDataGrid-row': {
            '&:last-child': {
              '& .MuiDataGrid-cell': {
                borderBottom: 'none'
              }
            }
          }
        }}
      />

      {/* Custom Pagination */}
      <CustomPagination
        page={page}
        pageCount={pageCount}
        rowCount={rowCount}
        pageSize={pageSize}
        onPageChange={setPage}
      />

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={deleteDialog.open}
        onClose={handleDeleteCancel}
        PaperProps={{
          sx: {
            borderRadius: '12px',
            padding: '8px',
            minWidth: '400px'
          }
        }}
      >
        <DialogTitle sx={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: 2,
          color: '#dc3545',
          fontWeight: 600
        }}>
          <Warning sx={{ fontSize: 32 }} />
          Confirm Delete
        </DialogTitle>
        <DialogContent>
          <Typography sx={{ fontSize: '15px', color: '#666', marginTop: 1 }}>
            Are you sure you want to delete user <strong>{deleteDialog.username}</strong>?
          </Typography>
          <Typography sx={{ fontSize: '13px', color: '#999', marginTop: 1 }}>
            This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ padding: '16px 24px', gap: 1 }}>
          <Button
            onClick={handleDeleteCancel}
            sx={{
              color: '#666',
              border: '2px solid #ddd',
              borderRadius: '8px',
              padding: '8px 24px',
              fontWeight: 600,
              textTransform: 'none',
              '&:hover': {
                backgroundColor: '#f5f5f5',
                borderColor: '#999'
              }
            }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleDeleteConfirm}
            sx={{
              backgroundColor: '#dc3545',
              color: 'white',
              border: '2px solid #dc3545',
              borderRadius: '8px',
              padding: '8px 24px',
              fontWeight: 600,
              textTransform: 'none',
              '&:hover': {
                backgroundColor: '#c82333',
                borderColor: '#c82333'
              }
            }}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default Datatable;