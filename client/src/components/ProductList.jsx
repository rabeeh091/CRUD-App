import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../api';
import {
  Table, TableHead, TableRow, TableCell, TableBody,
  Button, CircularProgress, Typography, Stack, Paper
} from '@mui/material';

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    try {
      const res = await API.get('/products');
      setProducts(res.data.data || res.data);
    } catch (err) {
      console.error(err);
      alert('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProducts(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    try {
      await API.delete(`/products/${id}`);
      setProducts(prev => prev.filter(p => p._id !== id));
    } catch {
      alert('Delete failed');
    }
  };

  if (loading) {
    return <CircularProgress sx={{ display: 'block', m: '30px auto' }} />;
  }

  return (
    <Paper
      elevation={6}
      sx={{
        p: 3,
        mt: 4,
        borderRadius: 3,
        background: 'linear-gradient(135deg, #f9f9ff, #eef3ff)',
      }}
    >
      <Typography
        variant="h5"
        gutterBottom
        align="center"
        sx={{ fontWeight: 600, color: '#1a237e', mb: 2 }}
      >
        📦 Product List
      </Typography>

      {products.length === 0 ? (
        <Typography align="center" sx={{ color: 'text.secondary', mt: 2 }}>
          No products yet.
        </Typography>
      ) : (
        <Table sx={{ borderRadius: 2, overflow: 'hidden' }}>
          <TableHead>
            <TableRow sx={{ background: 'linear-gradient(45deg, #3949ab, #5c6bc0)' }}>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Name</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Price</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Quantity</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {products.map(p => (
              <TableRow
                key={p._id}
                hover
                sx={{
                  backgroundColor: '#fff',
                  '&:nth-of-type(odd)': { backgroundColor: '#f5f7ff' },
                }}
              >
                <TableCell>{p.name}</TableCell>
                <TableCell>${p.price}</TableCell>
                <TableCell>{p.qty}</TableCell>
                <TableCell>
                  <Stack direction="row" spacing={1}>
                    <Button
                      variant="outlined"
                      size="small"
                      component={Link}
                      to={`/edit/${p._id}`}
                      sx={{
                        textTransform: 'none',
                        borderRadius: 2,
                        borderColor: '#3949ab',
                        color: '#3949ab',
                        '&:hover': { background: '#e8eaf6' },
                      }}
                    >
                      ✏️ Edit
                    </Button>
                    <Button
                      variant="contained"
                      color="error"
                      size="small"
                      onClick={() => handleDelete(p._id)}
                      sx={{
                        textTransform: 'none',
                        borderRadius: 2,
                        fontWeight: 'bold',
                      }}
                    >
                      🗑️ Delete
                    </Button>
                  </Stack>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </Paper>
  );
}
