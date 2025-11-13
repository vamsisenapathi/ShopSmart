// services/__tests__/api.test.js
import axios from 'axios';
import apiService from '../api';

jest.mock('axios');

describe('apiService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    console.error = jest.fn(); // Mock console.error
    axios.create.mockImplementation(() => axios);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });


  describe('getProducts', () => {
    test('fetches products successfully', async () => {
      const mockProducts = [
        { id: 1, title: 'Product 1', price: 10.99 },
        { id: 2, title: 'Product 2', price: 20.99 }
      ];

      axios.create.mockReturnThis();
      axios.get.mockResolvedValue({ data: mockProducts });

      const result = await apiService.getProducts();

      expect(result).toHaveLength(2);
      expect(result[0]).toHaveProperty('stock');
    });

    test('throws error when API fails', async () => {
      axios.create.mockReturnThis();
      axios.get.mockRejectedValue(new Error('API Error'));

      await expect(apiService.getProducts()).rejects.toThrow('Failed to fetch products');
      expect(console.error).toHaveBeenCalledWith('Error fetching products:', expect.any(Error));
    });

    test('handles timeout error', async () => {
      axios.create.mockReturnThis();
      axios.get.mockRejectedValue(new Error('timeout of 10000ms exceeded'));

      await expect(apiService.getProducts()).rejects.toThrow('Failed to fetch products');
      expect(console.error).toHaveBeenCalled();
    });

    test('adds random stock to each product', async () => {
      const mockProducts = [
        { id: 1, title: 'Product 1', price: 10.99 }
      ];

      axios.create.mockReturnThis();
      axios.get.mockResolvedValue({ data: mockProducts });

      const result = await apiService.getProducts();

      expect(result[0].stock).toBeGreaterThanOrEqual(5);
      expect(result[0].stock).toBeLessThanOrEqual(54);
    });
  });

  describe('getProductById', () => {
    test('fetches single product successfully', async () => {
      const mockProduct = { id: 1, title: 'Product 1', price: 10.99 };

      axios.create.mockReturnThis();
      axios.get.mockResolvedValue({ data: mockProduct });

      const result = await apiService.getProductById(1);

      expect(result).toEqual(mockProduct);
      expect(axios.get).toHaveBeenCalledWith('/products/1');
    });

    test('throws error when product not found', async () => {
      axios.create.mockReturnThis();
      axios.get.mockRejectedValue(new Error('Not Found'));

      await expect(apiService.getProductById(999)).rejects.toThrow('Failed to fetch product');
      expect(console.error).toHaveBeenCalledWith('Error fetching product:', expect.any(Error));
    });
  });

  describe('getProductsByCategory', () => {
    test('fetches products by category successfully', async () => {
      const mockProducts = [
        { id: 1, title: 'Product 1', category: 'electronics' }
      ];

      axios.create.mockReturnThis();
      axios.get.mockResolvedValue({ data: mockProducts });

      const result = await apiService.getProductsByCategory('electronics');

      expect(result).toEqual(mockProducts);
      expect(axios.get).toHaveBeenCalledWith('/products/category/electronics');
    });

    test('throws error on category fetch failure', async () => {
      axios.create.mockReturnThis();
      axios.get.mockRejectedValue(new Error('API Error'));

      await expect(apiService.getProductsByCategory('invalid')).rejects.toThrow('Failed to fetch products');
      expect(console.error).toHaveBeenCalledWith('Error fetching products by category:', expect.any(Error));
    });
  });

  describe('getCategories', () => {
    test('fetches all categories successfully', async () => {
      const mockCategories = ['electronics', 'jewelery', 'men\'s clothing'];

      axios.create.mockReturnThis();
      axios.get.mockResolvedValue({ data: mockCategories });

      const result = await apiService.getCategories();

      expect(result).toEqual(mockCategories);
      expect(axios.get).toHaveBeenCalledWith('/products/categories');
    });

    test('throws error on categories fetch failure', async () => {
      axios.create.mockReturnThis();
      axios.get.mockRejectedValue(new Error('API Error'));

      await expect(apiService.getCategories()).rejects.toThrow('Failed to fetch categories');
      expect(console.error).toHaveBeenCalledWith('Error fetching categories:', expect.any(Error));
    });
  });

  describe('createProduct', () => {
    test('creates product successfully', async () => {
      const newProduct = { title: 'New Product', price: 29.99 };
      const mockResponse = { id: 21, ...newProduct };

      axios.create.mockReturnThis();
      axios.post.mockResolvedValue({ data: mockResponse });

      const result = await apiService.createProduct(newProduct);

      expect(result).toEqual(mockResponse);
      expect(axios.post).toHaveBeenCalledWith('/products', newProduct);
    });

    test('throws error on create failure', async () => {
      axios.create.mockReturnThis();
      axios.post.mockRejectedValue(new Error('API Error'));

      await expect(apiService.createProduct({})).rejects.toThrow('Failed to create product');
      expect(console.error).toHaveBeenCalledWith('Error creating product:', expect.any(Error));
    });
  });

  describe('updateProduct', () => {
    test('updates product successfully', async () => {
      const updatedData = { title: 'Updated Product', price: 39.99 };
      const mockResponse = { id: 1, ...updatedData };

      axios.create.mockReturnThis();
      axios.put.mockResolvedValue({ data: mockResponse });

      const result = await apiService.updateProduct(1, updatedData);

      expect(result).toEqual(mockResponse);
      expect(axios.put).toHaveBeenCalledWith('/products/1', updatedData);
    });

    test('throws error on update failure', async () => {
      axios.create.mockReturnThis();
      axios.put.mockRejectedValue(new Error('API Error'));

      await expect(apiService.updateProduct(1, {})).rejects.toThrow('Failed to update product');
      expect(console.error).toHaveBeenCalledWith('Error updating product:', expect.any(Error));
    });
  });

  describe('deleteProduct', () => {
    test('deletes product successfully', async () => {
      const mockResponse = { id: 1 };

      axios.create.mockReturnThis();
      axios.delete.mockResolvedValue({ data: mockResponse });

      const result = await apiService.deleteProduct(1);

      expect(result).toEqual(mockResponse);
      expect(axios.delete).toHaveBeenCalledWith('/products/1');
    });

    test('throws error on delete failure', async () => {
      axios.create.mockReturnThis();
      axios.delete.mockRejectedValue(new Error('API Error'));

      await expect(apiService.deleteProduct(1)).rejects.toThrow('Failed to delete product');
      expect(console.error).toHaveBeenCalledWith('Error deleting product:', expect.any(Error));
    });
  });

  describe('submitOrder', () => {
    test('submits order successfully', async () => {
      const orderData = {
        name: 'John Doe',
        items: [{ id: 1, quantity: 2 }],
        total: 21.98
      };

      const result = await apiService.submitOrder(orderData);

      expect(result.success).toBe(true);
      expect(result.orderId).toBeDefined();
      expect(typeof result.orderId).toBe('string');
      expect(result.message).toBe('Order placed successfully');
    });

    test('returns order ID in uppercase', async () => {
      const orderData = { total: 100 };

      const result = await apiService.submitOrder(orderData);

      expect(result.orderId).toMatch(/^[A-Z0-9]+$/);
    });

    test('resolves after simulated delay', async () => {
      jest.useFakeTimers();
      
      const orderPromise = apiService.submitOrder({ total: 50 });
      
      jest.advanceTimersByTime(1500);
      
      const result = await orderPromise;
      
      expect(result.success).toBe(true);
      
      jest.useRealTimers();
    });
  });

  describe('getCart', () => {
    test('fetches user cart successfully', async () => {
      const mockCart = { id: 1, userId: 1, products: [] };

      axios.create.mockReturnThis();
      axios.get.mockResolvedValue({ data: mockCart });

      const result = await apiService.getCart(1);

      expect(result).toEqual(mockCart);
      expect(axios.get).toHaveBeenCalledWith('/carts/1');
    });

    test('throws error on cart fetch failure', async () => {
      axios.create.mockReturnThis();
      axios.get.mockRejectedValue(new Error('API Error'));

      await expect(apiService.getCart(1)).rejects.toThrow('Failed to fetch cart');
      expect(console.error).toHaveBeenCalledWith('Error fetching cart:', expect.any(Error));
    });
  });
});