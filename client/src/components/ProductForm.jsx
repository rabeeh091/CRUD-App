import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import API from '../api';
import {
  TextField, Button, Paper, Typography, Stack, CircularProgress
} from '@mui/material';

export default function ProductForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', description: '', price: 0, qty: 0 });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    API.get(`/products/${id}`)
      .then(res => setForm(res.data))
      .catch(() => alert('Could not load product'))
      .finally(() => setLoading(false));
  }, [id]);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: name === 'price' || name === 'qty' ? Number(value) : value
    }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      if (id) {
        await API.put(`/products/${id}`, form);
        alert('Updated');
      } else {
        await API.post('/products', form);
        alert('Created');
      }
      navigate('/');
    } catch (err) {
      alert(err?.response?.data?.message || 'Save failed');
    }
  };

  if (loading) return <CircularProgress sx={{ display: 'block', m: '20px auto' }} />;

  return (
    <Paper
      elevation={6}
      sx={{
        p: 4,
        maxWidth: 500,
        mx: 'auto',
        mt: 5,
        borderRadius: 3,
        background: 'linear-gradient(135deg, #f0f4ff 0%, #e8f0ff 100%)'
      }}
    >
      <Typography
        variant="h5"
        gutterBottom
        align="center"
        sx={{ fontWeight: 600, color: '#1a237e' }}
      >
        {id ? '✏️ Edit Product' : '🆕 Create Product'}
      </Typography>

      <form onSubmit={onSubmit}>
        <Stack spacing={2}>
          <TextField
            label="Name"
            name="name"
            value={form.name}
            onChange={onChange}
            required
            fullWidth
            sx={{ backgroundColor: 'white', borderRadius: 2 }}
          />
          <TextField
            label="Description"
            name="description"
            value={form.description}
            onChange={onChange}
            multiline
            rows={3}
            fullWidth
            sx={{ backgroundColor: 'white', borderRadius: 2 }}
          />
          <TextField
            label="Price"
            name="price"
            type="number"
            value={form.price}
            onChange={onChange}
            required
            sx={{ backgroundColor: 'white', borderRadius: 2 }}
          />
          <TextField
            label="Quantity"
            name="qty"
            type="number"
            value={form.qty}
            onChange={onChange}
            sx={{ backgroundColor: 'white', borderRadius: 2 }}
          />

          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{
              py: 1.5,
              mt: 1,
              borderRadius: 3,
              fontWeight: 'bold',
              background: id
                ? 'linear-gradient(45deg, #1565c0, #42a5f5)'
                : 'linear-gradient(45deg, #2e7d32, #66bb6a)',
              '&:hover': {
                background: id
                  ? 'linear-gradient(45deg, #0d47a1, #1e88e5)'
                  : 'linear-gradient(45deg, #1b5e20, #43a047)'
              }
            }}
          >
            {id ? 'Update Product' : 'Create Product'}
          </Button>
        </Stack>
      </form>
    </Paper>
  );
}
