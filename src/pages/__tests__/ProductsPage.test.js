// pages/__tests__/ProductsPage.test.js
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider } from '@mui/styles';
import { createTheme } from '@mui/material/styles';
import ProductsPage from '../ProductsPage';

const theme = createTheme();

const mockProducts = [
  {
    id: 1,
    title: 'Product 1',
    price: 10.99,
    description: 'Description 1',
    category: 'electronics',
    image: 'https://via.placeholder.com/150',
    rating: { rate: 4.5, count: 100 }
  },
  {
    id: 2,
    title: 'Product 2',
    price: 20.99,
    description: 'Description 2',
    category: 'jewelery',
    image: 'https://via.placeholder.com/150',
    rating: { rate: 3.5, count: 50 }
  }
];

describe('ProductsPage Component', () => {
  const mockOnAddToCart = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  const renderProductsPage = (props = {}) => {
    const defaultProps = {
      products: mockProducts,
      loading: false,
      onAddToCart: mockOnAddToCart,
      ...props,
    };

    return render(
      <ThemeProvider theme={theme}>
        <ProductsPage {...defaultProps} />
      </ThemeProvider>
    );
  };

  test('renders page title', () => {
    renderProductsPage();
    expect(screen.getByText('All Products')).toBeInTheDocument();
  });

  test('displays loading state', () => {
    renderProductsPage({ loading: true, products: [] });
    expect(screen.getByText(/Loading products from FakeStore API/i)).toBeInTheDocument();
    expect(screen.getByRole('progressbar')).toBeInTheDocument();
  });

  test('renders all products', () => {
    renderProductsPage();
    expect(screen.getByText('Product 1')).toBeInTheDocument();
    expect(screen.getByText('Product 2')).toBeInTheDocument();
  });

  test('renders product details', () => {
    renderProductsPage();
    
    // Prices
    expect(screen.getByText('$10.99')).toBeInTheDocument();
    expect(screen.getByText('$20.99')).toBeInTheDocument();
    
    // Descriptions
    expect(screen.getByText('Description 1')).toBeInTheDocument();
    expect(screen.getByText('Description 2')).toBeInTheDocument();
    
    // Ratings with count
    expect(screen.getByText('4.5')).toBeInTheDocument();
    expect(screen.getByText('(100)')).toBeInTheDocument();
    expect(screen.getByText('3.5')).toBeInTheDocument();
    expect(screen.getByText('(50)')).toBeInTheDocument();
  });

  test('calls onAddToCart when add button is clicked', () => {
    renderProductsPage();
    const addButtons = screen.getAllByText('Add to Cart');
    fireEvent.click(addButtons[0]);
    expect(mockOnAddToCart).toHaveBeenCalledWith(mockProducts[0]);
  });

  describe('Search functionality', () => {
    test('filters products by title', async () => {
      renderProductsPage();
      const searchInput = screen.getByPlaceholderText('Search products...');
      
      fireEvent.change(searchInput, { target: { value: 'Product 1' } });
      
      await waitFor(() => {
        expect(screen.getByText('Product 1')).toBeInTheDocument();
        expect(screen.queryByText('Product 2')).not.toBeInTheDocument();
      });
    });

    test('filters products by description', async () => {
      renderProductsPage();
      const searchInput = screen.getByPlaceholderText('Search products...');
      
      fireEvent.change(searchInput, { target: { value: 'Description 2' } });
      
      await waitFor(() => {
        expect(screen.queryByText('Product 1')).not.toBeInTheDocument();
        expect(screen.getByText('Product 2')).toBeInTheDocument();
      });
    });

    test('shows no results message for non-matching search', async () => {
      renderProductsPage();
      const searchInput = screen.getByPlaceholderText('Search products...');
      
      fireEvent.change(searchInput, { target: { value: 'NonExistentProduct' } });
      
      await waitFor(() => {
        expect(screen.getByText('No products found')).toBeInTheDocument();
        expect(screen.getByText('Try adjusting your search or filters')).toBeInTheDocument();
      });
    });
  });

  describe('Category filtering', () => {
    test('filters products by category', async () => {
      renderProductsPage();
      const categorySelect = screen.getAllByRole('combobox')[0];
      
      fireEvent.mouseDown(categorySelect);
      const electronics = await screen.findByText('Electronics');
      fireEvent.click(electronics);
      
      await waitFor(() => {
        expect(screen.getByText('Product 1')).toBeInTheDocument();
        expect(screen.queryByText('Product 2')).not.toBeInTheDocument();
      });
    });

    test('shows all products when All Categories is selected', async () => {
      renderProductsPage();
      const categorySelect = screen.getAllByRole('combobox')[0];
      
      // First select a category
      fireEvent.mouseDown(categorySelect);
      const electronics = await screen.findByText('Electronics');
      fireEvent.click(electronics);
      
      // Then go back to all categories
      await waitFor(() => {
        expect(screen.queryByText('Product 2')).not.toBeInTheDocument();
      });
      
      fireEvent.mouseDown(categorySelect);
      const allCategories = await screen.findByText('All Categories');
      fireEvent.click(allCategories);
      
      await waitFor(() => {
        expect(screen.getByText('Product 1')).toBeInTheDocument();
        expect(screen.getByText('Product 2')).toBeInTheDocument();
      });
    });
  });

  describe('Sorting functionality', () => {
    test('sorts products by price low to high', async () => {
      renderProductsPage();
      const sortSelects = screen.getAllByRole('combobox');
      const sortSelect = sortSelects[sortSelects.length - 1];
      
      userEvent.click(sortSelect);
      const option = await screen.findByText('Price: Low to High');
      userEvent.click(option);
      
      await waitFor(() => {
        const prices = screen.getAllByText(/\$\d+\.\d+/);
        expect(prices[0]).toHaveTextContent('$10.99');
        expect(prices[1]).toHaveTextContent('$20.99');
      });
    });

    test('sorts products by price high to low', async () => {
      renderProductsPage();
      const sortSelects = screen.getAllByRole('combobox');
      const sortSelect = sortSelects[sortSelects.length - 1];
      
      userEvent.click(sortSelect);
      const option = await screen.findByText('Price: High to Low');
      userEvent.click(option);
      
      await waitFor(() => {
        const prices = screen.getAllByText(/\$\d+\.\d+/);
        expect(prices[0]).toHaveTextContent('$20.99');
        expect(prices[1]).toHaveTextContent('$10.99');
      });
    });

    test('sorts products by rating with missing rating objects', async () => {
      const productsWithMissingRating = [
        {
          id: 1,
          title: 'Product 1',
          price: 10.99,
          description: 'Description 1',
          category: 'electronics',
          image: 'https://via.placeholder.com/150',
          rating: null // Missing rating object
        },
        {
          id: 2,
          title: 'Product 2',
          price: 20.99,
          description: 'Description 2',
          category: 'jewelery',
          image: 'https://via.placeholder.com/150',
          rating: { rate: 3.5, count: 50 }
        }
      ];

      renderProductsPage({ products: productsWithMissingRating });
      const sortSelects = screen.getAllByRole('combobox');
      const sortSelect = sortSelects[sortSelects.length - 1];
      
      userEvent.click(sortSelect);
      const option = await screen.findByText('Highest Rated');
      userEvent.click(option);
      
      await waitFor(() => {
        const products = screen.getAllByText(/Product \d/);
        expect(products[0].textContent).toBe('Product 2'); // Product with rating should be first
        expect(products[1].textContent).toBe('Product 1'); // Product with no rating should be last
      });
    });

    test('sorts products by rating', async () => {
      renderProductsPage();
      const sortSelects = screen.getAllByRole('combobox');
      const sortSelect = sortSelects[sortSelects.length - 1];
      
      userEvent.click(sortSelect);
      const option = await screen.findByText('Highest Rated');
      userEvent.click(option);
      
      await waitFor(() => {
        // First get all product cards
        const products = screen.getAllByText(/Product \d/);
        
        // Then find the rating in each product card's parent
        const rating1 = products[0].closest('.MuiCard-root').querySelector('.MuiBox-root:has(.MuiSvgIcon-root)').textContent;
        const rating2 = products[1].closest('.MuiCard-root').querySelector('.MuiBox-root:has(.MuiSvgIcon-root)').textContent;
        
        expect(rating1).toContain('4.5');
        expect(rating2).toContain('3.5');
      });
    });
  });

  test('handles products with missing rating data', () => {
    const productsWithMissingData = [
      {
        ...mockProducts[0],
        rating: undefined
      }
    ];
    renderProductsPage({ products: productsWithMissingData });
    
    expect(screen.getByText('N/A')).toBeInTheDocument();
    expect(screen.getByText('(0)')).toBeInTheDocument();
  });

  test('handles rating sort with all missing ratings', async () => {
    const productsWithoutRatings = [
      {
        id: 1,
        title: 'Product 1',
        price: 10.99,
        description: 'Description 1',
        category: 'electronics',
        image: 'https://via.placeholder.com/150',
      },
      {
        id: 2,
        title: 'Product 2',
        price: 20.99,
        description: 'Description 2',
        category: 'jewelery',
        image: 'https://via.placeholder.com/150',
      }
    ];
    
    renderProductsPage({ products: productsWithoutRatings });
    const sortSelects = screen.getAllByRole('combobox');
    const sortSelect = sortSelects[sortSelects.length - 1];
    
    userEvent.click(sortSelect);
    const option = await screen.findByText('Highest Rated');
    userEvent.click(option);
    
    await waitFor(() => {
      // Since both products have no rating, they should maintain their original order
      const products = screen.getAllByText(/Product \d/);
      expect(products[0].textContent).toBe('Product 1');
      expect(products[1].textContent).toBe('Product 2');
    });
  });

  test('shows results count', () => {
    renderProductsPage();
    expect(screen.getByText('Showing 2 of 2 products')).toBeInTheDocument();
  });

  test('updates results count when filtering', async () => {
    renderProductsPage();
    const searchInput = screen.getByPlaceholderText('Search products...');
    
    fireEvent.change(searchInput, { target: { value: 'Product 1' } });
    
    await waitFor(() => {
      expect(screen.getByText('Showing 1 of 2 products')).toBeInTheDocument();
    });
  });

  test('renders product images and card styles', () => {
    const { container } = renderProductsPage();
    const images = container.querySelectorAll('img');
    const productCards = container.querySelectorAll('.MuiCard-root');

    expect(images.length).toBe(2);
    expect(productCards[0]).toHaveStyle({ transition: 'all 0.3s ease' });
    
    images.forEach(img => {
      expect(img).toHaveClass('MuiCardMedia-root');
      expect(img).toHaveAttribute('alt');
    });
  });
});