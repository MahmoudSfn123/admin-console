// EntityForm.jsx - Universal form component for all entity types
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { 
  Box, 
  Paper, 
  TextField, 
  Button, 
  Typography, 
  FormControl, 
  InputLabel, 
  Select, 
  MenuItem,
  Alert
} from "@mui/material";
import Navbar from "../../components/navbar/Navbar";
import Sidebar from "../../components/sidebar/Sidebar";

const EntityForm = () => {
  const { entityType } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [parentOptions, setParentOptions] = useState([]);

  // Define form fields for each entity type
  const formFields = {
    departments: [
      { name: 'name', label: 'Department Name', type: 'text', required: true },
      { name: 'description', label: 'Description', type: 'text', required: true },
      { name: 'manager', label: 'Manager', type: 'text', required: true },
      { name: 'status', label: 'Status', type: 'select', options: ['active', 'inactive'], required: true }
    ],
    directories: [
      { name: 'name', label: 'Directory Name', type: 'text', required: true },
      { name: 'department', label: 'Department', type: 'select', parentEntity: 'departments', required: true },
      { name: 'description', label: 'Description', type: 'text', required: true },
      { name: 'head', label: 'Head', type: 'text', required: true },
      { name: 'status', label: 'Status', type: 'select', options: ['active', 'inactive'], required: true }
    ],
    branches: [
      { name: 'name', label: 'Branch Name', type: 'text', required: true },
      { name: 'directory', label: 'Directory', type: 'select', parentEntity: 'directories', required: true },
      { name: 'location', label: 'Location', type: 'text', required: true },
      { name: 'supervisor', label: 'Supervisor', type: 'text', required: true },
      { name: 'status', label: 'Status', type: 'select', options: ['active', 'inactive'], required: true }
    ],
    teams: [
      { name: 'name', label: 'Team Name', type: 'text', required: true },
      { name: 'branch', label: 'Branch', type: 'select', parentEntity: 'branches', required: true },
      { name: 'teamLead', label: 'Team Lead', type: 'text', required: true },
      { name: 'members', label: 'Number of Members', type: 'number', required: true },
      { name: 'project', label: 'Current Project', type: 'text', required: true },
      { name: 'status', label: 'Status', type: 'select', options: ['active', 'inactive'], required: true }
    ]
  };

  const currentFields = formFields[entityType] || [];
  const entityTitle = entityType ? entityType.charAt(0).toUpperCase() + entityType.slice(1, -1) : '';

  useEffect(() => {
    // Initialize form data with empty values
    const initialData = {};
    currentFields.forEach(field => {
      initialData[field.name] = field.type === 'number' ? 0 : '';
    });
    setFormData(initialData);

    // Load parent entity options for select fields
    const loadParentOptions = async () => {
      const parentEntityFields = currentFields.filter(field => field.parentEntity);
      
      for (const field of parentEntityFields) {
        try {
          const response = await fetch(`http://localhost:3001/${field.parentEntity}`);
          const data = await response.json();
          setParentOptions(prev => ({
            ...prev,
            [field.parentEntity]: data
          }));
        } catch (error) {
          console.error(`Error loading ${field.parentEntity}:`, error);
        }
      }
    };

    if (currentFields.length > 0) {
      loadParentOptions();
    }
  }, [entityType]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`http://localhost:3001/${entityType}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to create entity');
      }

      setSuccess(true);
      setTimeout(() => {
        navigate('/hierarchy');
      }, 1500);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigate('/hierarchy');
  };

  const renderField = (field) => {
    if (field.type === 'select') {
      const options = field.options || (parentOptions[field.parentEntity] || []);
      
      return (
        <FormControl fullWidth key={field.name} required={field.required}>
          <InputLabel>{field.label}</InputLabel>
          <Select
            name={field.name}
            value={formData[field.name] || ''}
            onChange={handleInputChange}
            label={field.label}
          >
            {field.options ? 
              field.options.map(option => (
                <MenuItem key={option} value={option}>
                  {option.charAt(0).toUpperCase() + option.slice(1)}
                </MenuItem>
              )) :
              options.map(option => (
                <MenuItem key={option.id} value={option.name}>
                  {option.name}
                </MenuItem>
              ))
            }
          </Select>
        </FormControl>
      );
    }

    return (
      <TextField
        key={field.name}
        name={field.name}
        label={field.label}
        type={field.type}
        value={formData[field.name] || ''}
        onChange={handleInputChange}
        required={field.required}
        fullWidth
        variant="outlined"
      />
    );
  };

  if (!entityType || !currentFields.length) {
    return (
      <div className="list">
        <Sidebar />
        <div className="listContainer">
          <Navbar />
          <Box sx={{ p: 3 }}>
            <Alert severity="error">Invalid entity type</Alert>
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
        <Box sx={{ p: 3 }}>
          <Paper elevation={3} sx={{ p: 4, maxWidth: 600, mx: 'auto' }}>
            <Typography variant="h4" component="h1" gutterBottom>
              Add New {entityTitle}
            </Typography>

            {error && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {error}
              </Alert>
            )}

            {success && (
              <Alert severity="success" sx={{ mb: 2 }}>
                {entityTitle} created successfully! Redirecting...
              </Alert>
            )}

            <form onSubmit={handleSubmit}>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {currentFields.map(renderField)}

                <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
                  <Button
                    type="submit"
                    variant="contained"
                    disabled={loading}
                    sx={{ 
                      backgroundColor: '#1976d2',
                      '&:hover': { backgroundColor: '#1565c0' }
                    }}
                  >
                    {loading ? 'Creating...' : `Create ${entityTitle}`}
                  </Button>
                  <Button
                    type="button"
                    variant="outlined"
                    onClick={handleCancel}
                    disabled={loading}
                  >
                    Cancel
                  </Button>
                </Box>
              </Box>
            </form>
          </Paper>
        </Box>
      </div>
    </div>
  );
};

export default EntityForm;