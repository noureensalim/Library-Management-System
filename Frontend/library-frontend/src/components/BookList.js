// src/components/BookList.js
import React, { useState, useEffect, useCallback } from 'react';
import { AgGridReact } from 'ag-grid-react';
import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-material.css';
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  IconButton,
  Snackbar,
  Alert,
  InputAdornment
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Search as SearchIcon,
  Refresh as RefreshIcon
} from '@mui/icons-material';
import BookDialog from './BookDialog';
import bookService from '../services/bookService';

// Register AG Grid modules
ModuleRegistry.registerModules([AllCommunityModule]);

const BookList = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success'
  });

  // AG-Grid column definitions
  const columnDefs = [
    {
      headerName: 'ID',
      field: 'id',
      width: 100,
      sortable: true,
      filter: true
    },
    {
      headerName: 'Title',
      field: 'title',
      flex: 1,
      sortable: true,
      filter: true,
      minWidth: 200
    },
    {
      headerName: 'Author',
      field: 'author',
      flex: 1,
      sortable: true,
      filter: true,
      minWidth: 200
    },
    {
      headerName: 'Price',
      field: 'price',
      width: 150,
      sortable: true,
      filter: true,
      valueFormatter: (params) => {
        return params.value ? `₹${params.value.toFixed(2)}` : '₹0.00';
      }
    },
    {
      headerName: 'Actions',
      field: 'id',
      width: 120,
      cellRenderer: (params) => {
        return (
          <IconButton
            color="primary"
            size="small"
            onClick={() => handleEdit(params.data)}
          >
            <EditIcon />
          </IconButton>
        );
      }
    }
  ];

  // Default column properties
  const defaultColDef = {
    resizable: true,
    sortable: true,
    filter: true,
    wrapText: false,
    autoHeight: false,
  };

  // Fetch books
  const fetchBooks = useCallback(async (search = '') => {
    setLoading(true);
    try {
      const response = await bookService.getAllBooks(search);
      setBooks(response.data);
    } catch (error) {
      showSnackbar('Error fetching books: ' + error.message, 'error');
    } finally {
      setLoading(false);
    }
  }, []);

  // Initial load
  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  // Handle search
  const handleSearch = () => {
    fetchBooks(searchQuery);
  };

  // Handle search on Enter key
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  // Handle refresh
  const handleRefresh = () => {
    setSearchQuery('');
    fetchBooks('');
  };

  // Handle add new book
  const handleAddNew = () => {
    setSelectedBook(null);
    setDialogOpen(true);
  };

  // Handle edit book
  const handleEdit = (book) => {
    setSelectedBook(book);
    setDialogOpen(true);
  };

  // Handle save (create or update)
  const handleSave = async (bookData) => {
    try {
      if (selectedBook) {
        // Update existing book
        await bookService.updateBook(selectedBook.id, bookData);
        showSnackbar('Book updated successfully', 'success');
      } else {
        // Create new book
        await bookService.createBook(bookData);
        showSnackbar('Book added successfully', 'success');
      }
      setDialogOpen(false);
      fetchBooks(searchQuery);
    } catch (error) {
      showSnackbar('Error saving book: ' + error.message, 'error');
    }
  };

  // Show snackbar notification
  const showSnackbar = (message, severity) => {
    setSnackbar({
      open: true,
      message,
      severity
    });
  };

  // Close snackbar
  const handleCloseSnackbar = () => {
    setSnackbar(prev => ({ ...prev, open: false }));
  };

  return (
    <Box sx={{ p: 3 }}>
      <Paper 
        elevation={3} 
        sx={{ 
          p: 4,
          borderRadius: 2,
          backgroundColor: '#ffffff',
        }}
      >
        {/* Header */}
        <Box sx={{ mb: 4, textAlign: 'center' }}>
          <Typography 
            variant="h4" 
            component="h1" 
            gutterBottom
            sx={{
              color: '#2196f3',
              fontWeight: 700,
              fontSize: { xs: '2rem', md: '2.5rem' },
              mb: 1
            }}
          >
            Library Management System
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
            Manage your book collection with ease
          </Typography>
          
          {/* Book Count Badge */}
          <Box 
            sx={{ 
              display: 'inline-flex',
              alignItems: 'center',
              gap: 1,
              px: 3,
              py: 1.5,
              borderRadius: 50,
              backgroundColor: '#2196f3',
              color: 'white',
              fontWeight: 600,
              fontSize: '1.1rem',
              boxShadow: '0 2px 4px rgba(33, 150, 243, 0.3)',
            }}
          >
            Total Books: {books.length}
          </Box>
        </Box>

        {/* Search and Actions Bar */}
        <Box sx={{ 
          display: 'flex', 
          gap: 2, 
          mb: 3, 
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <TextField
            placeholder="Search by title or author..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyPress={handleKeyPress}
            size="medium"
            sx={{ 
              flexGrow: 1, 
              minWidth: '300px',
              maxWidth: '500px',
              '& .MuiOutlinedInput-root': {
                borderRadius: 2,
                backgroundColor: 'white',
                '&:hover fieldset': {
                  borderColor: '#2196f3',
                },
                '&.Mui-focused fieldset': {
                  borderColor: '#2196f3',
                  borderWidth: 2,
                },
              },
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: '#2196f3' }} />
                </InputAdornment>
              )
            }}
          />
          <Button
            variant="outlined"
            onClick={handleSearch}
            startIcon={<SearchIcon />}
            sx={{
              borderRadius: 2,
              px: 3,
              py: 1.2,
              borderWidth: 2,
              borderColor: '#2196f3',
              color: '#2196f3',
              fontWeight: 600,
              '&:hover': {
                borderWidth: 2,
                borderColor: '#1976d2',
                backgroundColor: 'rgba(33, 150, 243, 0.04)',
              },
            }}
          >
            Search
          </Button>
          <Button
            variant="outlined"
            onClick={handleRefresh}
            startIcon={<RefreshIcon />}
            sx={{
              borderRadius: 2,
              px: 3,
              py: 1.2,
              borderWidth: 2,
              borderColor: '#4caf50',
              color: '#4caf50',
              fontWeight: 600,
              '&:hover': {
                borderWidth: 2,
                borderColor: '#388e3c',
                backgroundColor: 'rgba(76, 175, 80, 0.04)',
              },
            }}
          >
            Refresh
          </Button>
          <Button
            variant="contained"
            onClick={handleAddNew}
            startIcon={<AddIcon />}
            sx={{
              borderRadius: 2,
              px: 3,
              py: 1.2,
              backgroundColor: '#2196f3',
              fontWeight: 600,
              boxShadow: '0 2px 4px rgba(33, 150, 243, 0.3)',
              '&:hover': {
                backgroundColor: '#1976d2',
                boxShadow: '0 4px 8px rgba(33, 150, 243, 0.4)',
              },
            }}
          >
            Add Book
          </Button>
        </Box>

        {/* AG-Grid Table */}
        <Box 
          className="ag-theme-material" 
          sx={{ 
            height: 500, 
            width: '100%',
            borderRadius: 2,
            overflow: 'hidden',
            boxShadow: '0 1px 3px 0 rgb(0 0 0 / 0.1)',
          }}
        >
          <AgGridReact
            rowData={books}
            columnDefs={columnDefs}
            defaultColDef={defaultColDef}
            pagination={true}
            paginationPageSize={10}
            paginationPageSizeSelector={[10, 20, 50]}
            loading={loading}
            animateRows={true}
            rowSelection="single"
            rowHeight={60}
            headerHeight={60}
          />
        </Box>
      </Paper>

      {/* Add/Edit Dialog */}
      <BookDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        onSave={handleSave}
        book={selectedBook}
      />

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert 
          onClose={handleCloseSnackbar} 
          severity={snackbar.severity}
          sx={{ 
            width: '100%',
            borderRadius: 2,
            fontWeight: 600,
          }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default BookList;