// Hierarchy.jsx - Main component (updated)
import React, { useState, useEffect } from "react";
import { DataGrid } from "@mui/x-data-grid";
import Navbar from "../../components/navbar/Navbar";
import Sidebar from "../../components/sidebar/Sidebar";
import { Box, Typography, Tabs, Tab, Chip, IconButton } from "@mui/material";
import { FirstPage, LastPage, NavigateBefore, NavigateNext, Business, Folder, AccountTree, Group } from "@mui/icons-material";
import { Link } from "react-router-dom";

import "./hierarchy.scss";

const PAGE_SIZE = 5;

const hierarchyColumns = {
  departments: [
    { field: 'id', headerName: 'ID', width: 70 },
    { 
      field: 'name', 
      headerName: 'Department Name', 
      width: 200,
      renderCell: (params) => (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Business sx={{ mr: 1, color: '#1976d2' }} />
          {params.value}
        </Box>
      )
    },
    { field: 'description', headerName: 'Description', width: 300 },
    { field: 'manager', headerName: 'Manager', width: 150 },
    { 
      field: 'status', 
      headerName: 'Status', 
      width: 120,
      renderCell: (params) => (
        <Chip 
          label={params.value} 
          color={params.value === 'active' ? 'success' : 'default'}
          size="small"
        />
      )
    }
  ],
  directories: [
    { field: 'id', headerName: 'ID', width: 70 },
    { 
      field: 'name', 
      headerName: 'Directory Name', 
      width: 200,
      renderCell: (params) => (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Folder sx={{ mr: 1, color: '#ff9800' }} />
          {params.value}
        </Box>
      )
    },
    { field: 'department', headerName: 'Department', width: 150 },
    { field: 'description', headerName: 'Description', width: 250 },
    { field: 'head', headerName: 'Head', width: 150 },
    { 
      field: 'status', 
      headerName: 'Status', 
      width: 120,
      renderCell: (params) => (
        <Chip 
          label={params.value} 
          color={params.value === 'active' ? 'success' : 'default'}
          size="small"
        />
      )
    }
  ],
  branches: [
    { field: 'id', headerName: 'ID', width: 70 },
    { 
      field: 'name', 
      headerName: 'Branch Name', 
      width: 200,
      renderCell: (params) => (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <AccountTree sx={{ mr: 1, color: '#4caf50' }} />
          {params.value}
        </Box>
      )
    },
    { field: 'directory', headerName: 'Directory', width: 150 },
    { field: 'location', headerName: 'Location', width: 200 },
    { field: 'supervisor', headerName: 'Supervisor', width: 150 },
    { 
      field: 'status', 
      headerName: 'Status', 
      width: 120,
      renderCell: (params) => (
        <Chip 
          label={params.value} 
          color={params.value === 'active' ? 'success' : 'default'}
          size="small"
        />
      )
    }
  ],
  teams: [
    { field: 'id', headerName: 'ID', width: 70 },
    { 
      field: 'name', 
      headerName: 'Team Name', 
      width: 200,
      renderCell: (params) => (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Group sx={{ mr: 1, color: '#9c27b0' }} />
          {params.value}
        </Box>
      )
    },
    { field: 'branch', headerName: 'Branch', width: 150 },
    { field: 'teamLead', headerName: 'Team Lead', width: 150 },
    { field: 'members', headerName: 'Members', width: 100, type: 'number' },
    { field: 'project', headerName: 'Current Project', width: 200 },
    { 
      field: 'status', 
      headerName: 'Status', 
      width: 120,
      renderCell: (params) => (
        <Chip 
          label={params.value} 
          color={params.value === 'active' ? 'success' : 'default'}
          size="small"
        />
      )
    }
  ]
};

const Hierarchy = () => {
  const [currentTab, setCurrentTab] = useState(0);
  const [data, setData] = useState({});
  const [page, setPage] = useState(0);
  const [rowCount, setRowCount] = useState(0);
  const [loading, setLoading] = useState(false);

  const tabLabels = ['Departments', 'Directories', 'Branches', 'Teams'];
  const tabKeys = ['departments', 'directories', 'branches', 'teams'];
  const currentKey = tabKeys[currentTab];

  useEffect(() => {
    setLoading(true);
    fetch(`http://localhost:3001/${currentKey}`)
      .then(res => res.json())
      .then(res => {
        setRowCount(res.length);
        const start = page * PAGE_SIZE;
        const sliced = res.slice(start, start + PAGE_SIZE);
        setData({ [currentKey]: sliced });
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [currentKey, page]);

  const handleTabChange = (_, newValue) => {
    setCurrentTab(newValue);
    setPage(0);
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this item?");
    if (!confirmDelete) return;

    try {
      await fetch(`http://localhost:3001/${currentKey}/${id}`, {
        method: 'DELETE'
      });

      setData((prevData) => {
        const updated = prevData[currentKey].filter(item => item.id !== id);
        return { ...prevData, [currentKey]: updated };
      });

      setRowCount(prev => prev - 1);
    } catch (error) {
      console.error("Error deleting item:", error);
    }
  };

  const actionColumn = [{
    field: "action",
    headerName: "Action",
    width: 100,
    renderCell: (params) => (
      <div className="cellAction">
        <div 
          className="deleteButton" 
          onClick={() => handleDelete(params.row.id)}
        >
          Delete
        </div>
      </div>
    )
  }];

  const currentColumns = [...(hierarchyColumns[currentKey] || []), ...actionColumn];
  const currentData = data[currentKey] || [];
  const pageCount = Math.ceil(rowCount / PAGE_SIZE);

  return (
    <div className="list">
      <Sidebar />
      <div className="listContainer">
        <Navbar />
        <div className="hierarchy">
          <div className="hierarchyTitle">
            <span>Organization Hierarchy</span>
            <Link 
              to={`/hierarchy/${currentKey}/new`} 
              className="link"
              style={{
                textDecoration: 'none',
                padding: '8px 16px',
                backgroundColor: '#1976d2',
                color: 'white',
                borderRadius: '4px',
                fontWeight: '500'
              }}
            >
              Add New {tabLabels[currentTab].slice(0, -1)}
            </Link>
          </div>

          <div className="nestedViewButtonContainer" style={{ marginBottom: "1rem", textAlign: "right" }}>
            <Link to="/hierarchy/nested" className="nestedViewButton">
              View Nested Hierarchy
            </Link>
          </div>

          <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 2 }}>
            <Tabs
              value={currentTab}
              onChange={handleTabChange}
              sx={{
                '& .MuiTab-root': {
                  color: '#616161',
                  fontWeight: '400',
                  '&.Mui-selected': {
                    color: 'darkblue',
                    fontWeight: '500'
                  }
                },
                '& .MuiTabs-indicator': {
                  backgroundColor: 'darkblue'
                }
              }}
            >
              <Tab label="Departments" icon={<Business />} iconPosition="start" />
              <Tab label="Directories" icon={<Folder />} iconPosition="start" />
              <Tab label="Branches" icon={<AccountTree />} iconPosition="start" />
              <Tab label="Teams" icon={<Group />} iconPosition="start" />
            </Tabs>
          </Box>

          <DataGrid
            className="datagrid"
            rows={currentData}
            columns={currentColumns}
            paginationModel={{ page, pageSize: PAGE_SIZE }}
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
              '& .MuiDataGrid-footerContainer': { display: 'none' },
              '& .MuiDataGrid-main': {
                '& .MuiDataGrid-columnHeaders': { borderBottom: '1px solid #e0e0e0' },
                '& .MuiDataGrid-virtualScroller': { marginBottom: 0 }
              },
              '& .MuiDataGrid-root': { border: 'none' },
              '& .MuiDataGrid-cell': { borderBottom: '1px solid #f0f0f0' },
              '& .MuiDataGrid-row': {
                '&:last-child': { '& .MuiDataGrid-cell': { borderBottom: 'none' } }
              }
            }}
          />

          <CustomPagination
            page={page}
            pageCount={pageCount}
            rowCount={rowCount}
            pageSize={PAGE_SIZE}
            onPageChange={setPage}
          />
        </div>
      </div>
    </div>
  );
};

const CustomPagination = ({ page, pageCount, rowCount, pageSize, onPageChange }) => {
  const startRow = page * pageSize + 1;
  const endRow = Math.min((page + 1) * pageSize, rowCount);

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 16px', borderTop: '1px solid #e0e0e0', backgroundColor: '#fafafa', mt: 1 }}>
      <Typography variant="body2" color="text.secondary">Showing {startRow}-{endRow} of {rowCount} results</Typography>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <IconButton onClick={() => onPageChange(0)} disabled={page === 0} size="medium" sx={buttonStyle(page === 0)}>
          <FirstPage sx={{ mr: 0.5, fontSize: '16px' }} /> First
        </IconButton>
        <IconButton onClick={() => onPageChange(page - 1)} disabled={page === 0} size="medium" sx={buttonStyle(page === 0)}>
          <NavigateBefore sx={{ mr: 0.5, fontSize: '16px' }} /> Previous
        </IconButton>
        <Box sx={pageInfoStyle}>
          <Typography variant="body2" sx={{ fontWeight: '400', color: '#616161' }}>Page {page + 1} of {pageCount}</Typography>
        </Box>
        <IconButton onClick={() => onPageChange(page + 1)} disabled={page >= pageCount - 1} size="medium" sx={buttonStyle(page >= pageCount - 1)}>
          Next <NavigateNext sx={{ ml: 0.5, fontSize: '16px' }} />
        </IconButton>
        <IconButton onClick={() => onPageChange(pageCount - 1)} disabled={page >= pageCount - 1} size="medium" sx={buttonStyle(page >= pageCount - 1)}>
          Last <LastPage sx={{ ml: 0.5, fontSize: '16px' }} />
        </IconButton>
      </Box>
    </Box>
  );
};

const buttonStyle = (disabled) => ({
  backgroundColor: '#fff',
  border: `1px solid ${disabled ? '#ccc' : 'darkblue'}`,
  borderRadius: '5px',
  minWidth: '90px',
  height: '45px',
  fontSize: '14px',
  fontWeight: '400',
  color: disabled ? '#616161' : 'darkblue',
  textAlign: 'center',
  cursor: disabled ? 'not-allowed' : 'pointer',
  '&:hover': {
    backgroundColor: disabled ? '#fff' : 'rgba(0,0,139,0.05)',
    borderColor: disabled ? '#ccc' : 'darkblue'
  },
  '&:disabled': {
    color: '#616161',
    borderColor: '#ccc',
    cursor: 'not-allowed'
  }
});

const pageInfoStyle = {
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
};

export default Hierarchy;