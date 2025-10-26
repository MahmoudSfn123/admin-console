import React, { useState, useEffect } from "react";
import Navbar from "../../components/navbar/Navbar";
import Sidebar from "../../components/sidebar/Sidebar";
import { 
  Box, 
  Typography, 
  Paper, 
  Accordion, 
  AccordionSummary, 
  AccordionDetails, 
  Chip,
  IconButton,
  Tooltip,
  Card,
  CardContent,
  Avatar,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Divider
} from "@mui/material";
import { 
  ExpandMore, 
  Business, 
  Folder, 
  AccountTree, 
  Group,
  Person,
  ArrowBack,
  Visibility,
  Edit,
  Delete
} from "@mui/icons-material";
import { Link } from "react-router-dom";

import "./nestedHierarchy.scss";

const NestedHierarchy = () => {
  const [hierarchyData, setHierarchyData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedDepts, setExpandedDepts] = useState({});
  const [expandedDirs, setExpandedDirs] = useState({});
  const [expandedBranches, setExpandedBranches] = useState({});

  useEffect(() => {
    fetchHierarchyData();
  }, []);

  const fetchHierarchyData = async () => {
    setLoading(true);
    try {
      // Fetch all data in parallel
      const [deptRes, dirRes, branchRes, teamRes] = await Promise.all([
        fetch('http://localhost:3001/departments'),
        fetch('http://localhost:3001/directories'),
        fetch('http://localhost:3001/branches'),
        fetch('http://localhost:3001/teams')
      ]);

      const [departments, directories, branches, teams] = await Promise.all([
        deptRes.json(),
        dirRes.json(),
        branchRes.json(),
        teamRes.json()
      ]);

      // Structure the hierarchy
      const structuredData = departments.map(dept => ({
        ...dept,
        directories: directories
          .filter(dir => dir.department === dept.name)
          .map(dir => ({
            ...dir,
            branches: branches
              .filter(branch => branch.directory === dir.name)
              .map(branch => ({
                ...branch,
                teams: teams.filter(team => team.branch === branch.name)
              }))
          }))
      }));

      setHierarchyData(structuredData);
    } catch (error) {
      console.error('Error fetching hierarchy data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeptExpand = (deptId) => {
    setExpandedDepts(prev => ({
      ...prev,
      [deptId]: !prev[deptId]
    }));
  };

  const handleDirExpand = (dirId) => {
    setExpandedDirs(prev => ({
      ...prev,
      [dirId]: !prev[dirId]
    }));
  };

  const handleBranchExpand = (branchId) => {
    setExpandedBranches(prev => ({
      ...prev,
      [branchId]: !prev[branchId]
    }));
  };

  const getStatusColor = (status) => {
    return status === 'active' ? 'success' : 'default';
  };

  const renderTeamCard = (team) => (
    <Card key={team.id} sx={{ mb: 1, ml: 2, bgcolor: '#fafafa' }}>
      <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', flex: 1 }}>
            <Avatar sx={{ bgcolor: '#9c27b0', width: 32, height: 32, mr: 2 }}>
              <Group sx={{ fontSize: 16 }} />
            </Avatar>
            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#333' }}>
                {team.name}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Lead: {team.teamLead} • Members: {team.members}
              </Typography>
              {team.project && (
                <Typography variant="caption" sx={{ display: 'block', color: '#666' }}>
                  Project: {team.project}
                </Typography>
              )}
            </Box>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Chip 
              label={team.status} 
              color={getStatusColor(team.status)}
              size="small"
            />
            <Box sx={{ display: 'flex', gap: 0.5 }}>
              <Tooltip title="View Details">
                <IconButton size="small" sx={{ color: '#1976d2' }}>
                  <Visibility fontSize="small" />
                </IconButton>
              </Tooltip>
              <Tooltip title="Edit">
                <IconButton size="small" sx={{ color: '#ff9800' }}>
                  <Edit fontSize="small" />
                </IconButton>
              </Tooltip>
              <Tooltip title="Delete">
                <IconButton size="small" sx={{ color: '#f44336' }}>
                  <Delete fontSize="small" />
                </IconButton>
              </Tooltip>
            </Box>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );

  const renderBranch = (branch) => (
    <Box key={branch.id} sx={{ ml: 2, mb: 1 }}>
      <Accordion 
        expanded={expandedBranches[branch.id] || false}
        onChange={() => handleBranchExpand(branch.id)}
        sx={{ 
          boxShadow: 'none',
          border: '1px solid #e0e0e0',
          '&:before': { display: 'none' },
          bgcolor: '#f8f9fa'
        }}
      >
        <AccordionSummary expandIcon={<ExpandMore />}>
          <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
            <AccountTree sx={{ color: '#4caf50', mr: 2 }} />
            <Box sx={{ flex: 1 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
                {branch.name}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {branch.location} • Supervisor: {branch.supervisor}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mr: 2 }}>
              <Chip 
                label={`${branch.teams?.length || 0} Teams`} 
                size="small" 
                variant="outlined"
                sx={{ bgcolor: 'white' }}
              />
              <Chip 
                label={branch.status} 
                color={getStatusColor(branch.status)}
                size="small"
              />
            </Box>
          </Box>
        </AccordionSummary>
        <AccordionDetails sx={{ pt: 0 }}>
          {branch.teams && branch.teams.length > 0 ? (
            <Box>
              <Typography variant="body2" sx={{ mb: 2, color: '#666', fontWeight: 500 }}>
                Teams ({branch.teams.length})
              </Typography>
              {branch.teams.map(renderTeamCard)}
            </Box>
          ) : (
            <Typography variant="body2" color="text.secondary" sx={{ fontStyle: 'italic' }}>
              No teams assigned to this branch
            </Typography>
          )}
        </AccordionDetails>
      </Accordion>
    </Box>
  );

  const renderDirectory = (directory) => (
    <Box key={directory.id} sx={{ ml: 2, mb: 1 }}>
      <Accordion 
        expanded={expandedDirs[directory.id] || false}
        onChange={() => handleDirExpand(directory.id)}
        sx={{ 
          boxShadow: 'none',
          border: '1px solid #e0e0e0',
          '&:before': { display: 'none' },
          bgcolor: '#fff'
        }}
      >
        <AccordionSummary expandIcon={<ExpandMore />}>
          <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
            <Folder sx={{ color: '#ff9800', mr: 2 }} />
            <Box sx={{ flex: 1 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
                {directory.name}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Head: {directory.head}
              </Typography>
              {directory.description && (
                <Typography variant="caption" sx={{ display: 'block', color: '#666' }}>
                  {directory.description}
                </Typography>
              )}
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mr: 2 }}>
              <Chip 
                label={`${directory.branches?.length || 0} Branches`} 
                size="small" 
                variant="outlined"
                sx={{ bgcolor: 'white' }}
              />
              <Chip 
                label={directory.status} 
                color={getStatusColor(directory.status)}
                size="small"
              />
            </Box>
          </Box>
        </AccordionSummary>
        <AccordionDetails sx={{ pt: 0 }}>
          {directory.branches && directory.branches.length > 0 ? (
            <Box>
              <Typography variant="body2" sx={{ mb: 2, color: '#666', fontWeight: 500 }}>
                Branches ({directory.branches.length})
              </Typography>
              {directory.branches.map(renderBranch)}
            </Box>
          ) : (
            <Typography variant="body2" color="text.secondary" sx={{ fontStyle: 'italic' }}>
              No branches assigned to this directory
            </Typography>
          )}
        </AccordionDetails>
      </Accordion>
    </Box>
  );

  const renderDepartment = (department) => (
    <Paper key={department.id} sx={{ mb: 2, overflow: 'hidden' }}>
      <Accordion 
        expanded={expandedDepts[department.id] || false}
        onChange={() => handleDeptExpand(department.id)}
        sx={{ 
          boxShadow: 'none',
          '&:before': { display: 'none' }
        }}
      >
        <AccordionSummary 
          expandIcon={<ExpandMore />}
          sx={{ 
            bgcolor: '#1976d2', 
            color: 'white',
            '& .MuiAccordionSummary-expandIconWrapper': {
              color: 'white'
            }
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
            <Business sx={{ mr: 2 }} />
            <Box sx={{ flex: 1 }}>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                {department.name}
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                Manager: {department.manager}
              </Typography>
              {department.description && (
                <Typography variant="caption" sx={{ opacity: 0.8, display: 'block' }}>
                  {department.description}
                </Typography>
              )}
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mr: 2 }}>
              <Chip 
                label={`${department.directories?.length || 0} Directories`} 
                size="small" 
                sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white' }}
              />
              <Chip 
                label={department.status} 
                color={getStatusColor(department.status)}
                size="small"
                sx={{ bgcolor: 'white', color: department.status === 'active' ? '#2e7d32' : '#757575' }}
              />
            </Box>
          </Box>
        </AccordionSummary>
        <AccordionDetails sx={{ p: 0 }}>
          {department.directories && department.directories.length > 0 ? (
            <Box sx={{ p: 2 }}>
              <Typography variant="body2" sx={{ mb: 2, color: '#666', fontWeight: 500 }}>
                Directories ({department.directories.length})
              </Typography>
              {department.directories.map(renderDirectory)}
            </Box>
          ) : (
            <Box sx={{ p: 2 }}>
              <Typography variant="body2" color="text.secondary" sx={{ fontStyle: 'italic' }}>
                No directories assigned to this department
              </Typography>
            </Box>
          )}
        </AccordionDetails>
      </Accordion>
    </Paper>
  );

  if (loading) {
    return (
      <div className="list">
        <Sidebar />
        <div className="listContainer">
          <Navbar />
          <Box sx={{ p: 3, display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
            <Typography variant="h6" color="text.secondary">
              Loading hierarchy data...
            </Typography>
          </Box>
        </div>
      </div>
    );
  }

  return (
    <div className="list">
      <Sidebar />
      <div className="listContainer">
        <Navbar />
        <div className="nestedHierarchy">
          <Box sx={{ mb: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Link to="/hierarchy" style={{ textDecoration: 'none', marginRight: '16px' }}>
                <IconButton sx={{ color: '#1976d2' }}>
                  <ArrowBack />
                </IconButton>
              </Link>
              <Typography variant="h4" sx={{ fontWeight: 600, color: '#333' }}>
                Organization Nested Hierarchy
              </Typography>
            </Box>
            <Link to="/hierarchy" className="backButton">
              Back to List View
            </Link>
          </Box>

          <Box sx={{ mb: 2 }}>
            <Typography variant="body1" color="text.secondary">
              Explore your organization's complete structure with expandable departments, directories, branches, and teams.
            </Typography>
          </Box>

          <Box sx={{ mb: 3 }}>
            {hierarchyData.length > 0 ? (
              hierarchyData.map(renderDepartment)
            ) : (
              <Paper sx={{ p: 4, textAlign: 'center' }}>
                <Typography variant="h6" color="text.secondary" sx={{ mb: 2 }}>
                  No hierarchy data found
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Start by adding departments, directories, branches, and teams to build your organization structure.
                </Typography>
              </Paper>
            )}
          </Box>
        </div>
      </div>
    </div>
  );
};

export default NestedHierarchy;

