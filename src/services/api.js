// services/api.js
import axios from 'axios';

const API_BASE = 'https://fakestoreapi.com';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

const apiService = {
  // GET - Fetch all products
  getProducts: async () => {
    try {
      const response = await api.get('/products');
      return response.data.map(product => ({
        ...product,
        stock: Math.floor(Math.random() * 50) + 5
      }));
    } catch (error) {
      console.error('Error fetching products:', error);
      throw new Error('Failed to fetch products');
    }
  },

  // GET - Fetch single product
  getProductById: async (id) => {
    try {
      const response = await api.get(`/products/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching product:', error);
      throw new Error('Failed to fetch product');
    }
  },

  // GET - Fetch products by category
  getProductsByCategory: async (category) => {
    try {
      const response = await api.get(`/products/category/${category}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching products by category:', error);
      throw new Error('Failed to fetch products');
    }
  },

  // GET - Fetch all categories
  getCategories: async () => {
    try {
      const response = await api.get('/products/categories');
      return response.data;
    } catch (error) {
      console.error('Error fetching categories:', error);
      throw new Error('Failed to fetch categories');
    }
  },

  // POST - Create new product (simulated)
  createProduct: async (productData) => {
    try {
      const response = await api.post('/products', productData);
      return response.data;
    } catch (error) {
      console.error('Error creating product:', error);
      throw new Error('Failed to create product');
    }
  },

  // PUT - Update product (simulated)
  updateProduct: async (id, productData) => {
    try {
      const response = await api.put(`/products/${id}`, productData);
      return response.data;
    } catch (error) {
      console.error('Error updating product:', error);
      throw new Error('Failed to update product');
    }
  },

  // DELETE - Delete product (simulated)
  deleteProduct: async (id) => {
    try {
      const response = await api.delete(`/products/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error deleting product:', error);
      throw new Error('Failed to delete product');
    }
  },

  // POST - Submit order (mock implementation)
  submitOrder: async (orderData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Generate a random order ID (uppercase letters and numbers)
        const orderId = Array.from(
          { length: 10 },
          () => '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'[Math.floor(Math.random() * 36)]
        ).join('');

        resolve({
          success: true,
          orderId,
          message: 'Order placed successfully'
        });
      }, 1500);
    });
  },

  // GET - Fetch user cart (if needed)
  getCart: async (userId) => {
    try {
      const response = await api.get(`/carts/${userId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching cart:', error);
      throw new Error('Failed to fetch cart');
    }
  },
};

export default apiService;