import React from 'react';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { ThemeProvider } from '@mui/styles';
import { createTheme } from '@mui/material/styles';
import CartPage from '../CartPage';

const theme = createTheme();

describe('CartPage Component', () => {
  const mockOnUpdateQuantity = jest.fn();
  const mockOnRemoveItem = jest.fn();
  const mockOnCheckout = jest.fn();

  const mockCartItems = [
    {
      id: 1,
      title: 'Test Product',
      price: 99.99,
      category: 'Electronics',
      image: 'test-image.jpg',
      quantity: 2,
    }
  ];

  const renderCartPage = (props = {}) => {
    const defaultProps = {
      cartItems: mockCartItems,
      onUpdateQuantity: mockOnUpdateQuantity,
      onRemove: mockOnRemoveItem,
      onCheckout: mockOnCheckout,
      ...props,
    };

    return render(
      <ThemeProvider theme={theme}>
        <CartPage {...defaultProps} />
      </ThemeProvider>
    );
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders cart title', () => {
    renderCartPage();
    expect(screen.getByText(/Shopping Cart/)).toBeInTheDocument();
  });

  test('displays empty cart message when no items', () => {
    renderCartPage({ cartItems: [] });
    expect(screen.getByText(/Your cart is empty/i)).toBeInTheDocument();
  });

  test('displays cart items correctly', () => {
    renderCartPage();
    expect(screen.getByText('Test Product')).toBeInTheDocument();
    expect(screen.getByText('Electronics')).toBeInTheDocument();
    expect(screen.getByText('$99.99')).toBeInTheDocument();
  });

  test('displays correct item quantity', () => {
    renderCartPage();
    const quantityText = screen.getByText('2');
    expect(quantityText).toBeInTheDocument();
  });

  test('calls onUpdateQuantity when increasing quantity', () => {
    renderCartPage();
    const addIcons = screen.getAllByTestId('AddIcon');
    fireEvent.click(addIcons[0]);
    expect(mockOnUpdateQuantity).toHaveBeenCalledWith(1, 3);
  });

  test('calls onUpdateQuantity when decreasing quantity', () => {
    renderCartPage();
    const removeIcons = screen.getAllByTestId('RemoveIcon');
    fireEvent.click(removeIcons[0]);
    expect(mockOnUpdateQuantity).toHaveBeenCalledWith(1, 1);
  });

  test('calls onRemoveItem when delete button is clicked', () => {
    renderCartPage();
    const deleteIcons = screen.getAllByTestId('DeleteIcon');
    fireEvent.click(deleteIcons[0]);
    expect(mockOnRemoveItem).toHaveBeenCalledWith(1);
  });

  test('calculates and displays total amount correctly', () => {
    renderCartPage({
      cartItems: [
        {
          id: 1,
          title: 'Test Product 1',
          price: 99.99,
          category: 'Electronics',
          image: 'test1.jpg',
          quantity: 2,
        },
        {
          id: 2,
          title: 'Test Product 2',
          price: 49.99,
          category: 'Accessories',
          image: 'test2.jpg',
          quantity: 1,
        }
      ]
    });

    const totalAmount = screen.getAllByText('$249.97')[0];
    expect(totalAmount).toBeInTheDocument();
  });

  test('calls onCheckout when Proceed to Checkout is clicked', () => {
    renderCartPage();
    const checkoutButton = screen.getByText(/Proceed to Checkout/i);
    fireEvent.click(checkoutButton);
    expect(mockOnCheckout).toHaveBeenCalled();
  });

  test('handles removal of last item', () => {
    renderCartPage({
      cartItems: [{
        ...mockCartItems[0],
        quantity: 1
      }]
    });
    
    const deleteIcon = screen.getByTestId('DeleteIcon');
    fireEvent.click(deleteIcon);
    expect(mockOnRemoveItem).toHaveBeenCalledWith(1);
  });

  test('shows continue shopping button when cart is empty', () => {
    renderCartPage({ cartItems: [] });
    const addProductsText = screen.getByText(/Add some products to get started!/i);
    expect(addProductsText).toBeInTheDocument();
  });

  test('handles undefined cart items gracefully', () => {
    renderCartPage({ cartItems: undefined });
    expect(screen.getByText(/Your cart is empty/i)).toBeInTheDocument();
  });

  test('handles null cart items gracefully', () => {
    renderCartPage({ cartItems: null });
    expect(screen.getByText(/Your cart is empty/i)).toBeInTheDocument();
  });

  test('handles items with invalid price gracefully', () => {
    renderCartPage({
      cartItems: [{
        ...mockCartItems[0],
        price: undefined
      }]
    });
    expect(screen.getAllByText('$0.00')[0]).toBeInTheDocument();
  });

  test('handles items with invalid quantity gracefully', () => {
    renderCartPage({
      cartItems: [{
        ...mockCartItems[0],
        quantity: undefined
      }]
    });
    expect(screen.getAllByText('$0.00')[0]).toBeInTheDocument();
  });

  test('handles zero quantity update gracefully', () => {
    renderCartPage({
      cartItems: [{
        ...mockCartItems[0],
        quantity: 1
      }]
    });
    const removeIcons = screen.getAllByTestId('RemoveIcon');
    fireEvent.click(removeIcons[0]); // Click should trigger remove since quantity is 1
    expect(mockOnRemoveItem).toHaveBeenCalledWith(1);
  });

  test('handles image load error', () => {
    renderCartPage();
    const img = screen.getByAltText('Test Product');
    fireEvent.error(img);
    expect(img.src).toContain('placeholder.jpg');
  });

  test('handles items without ID or title', () => {
    const itemsWithoutId = [
      {
        title: 'Product without ID',
        price: 19.99,
        image: 'test.jpg',
        quantity: 1
      },
      Object.create(null, {
        title: { value: 'Object with no prototype' },
        price: { value: 29.99 },
        quantity: { value: 1 }
      }),
      {
        title: 'Product with undefined ID',
        id: undefined,
        price: 39.99,
        image: 'test3.jpg',
        quantity: 1
      },
      {
        title: 'Product with null ID',
        id: null,
        price: 49.99,
        image: 'test4.jpg',
        quantity: 1
      },
      {
        title: 'Product with empty string ID',
        id: '',
        price: 59.99,
        image: 'test5.jpg',
        quantity: 1
      },
      {
        title: 'Product with zero ID',
        id: 0,
        price: 69.99,
        image: 'test6.jpg',
        quantity: 1
      }
    ];
    let mockCounter = 0;
    jest.spyOn(Math, 'random').mockImplementation(() => {
      mockCounter += 1;
      return mockCounter;
    });
    renderCartPage({ cartItems: itemsWithoutId });
    expect(screen.getByText('Product without ID')).toBeInTheDocument();
    expect(screen.getByText('Object with no prototype')).toBeInTheDocument();
    expect(screen.getByText('Product with undefined ID')).toBeInTheDocument();
    expect(screen.getByText('Product with null ID')).toBeInTheDocument();
    expect(screen.getByText('Product with empty string ID')).toBeInTheDocument();
    expect(screen.getByText('Product with zero ID')).toBeInTheDocument();
    jest.spyOn(Math, 'random').mockRestore();
  });

  test('handles mixed valid and invalid items', () => {
    const mixedItems = [
      {
        id: 1,
        title: 'Valid Product',
        price: 29.99,
        image: 'valid.jpg',
        quantity: 1
      },
      {
        price: 19.99,
        image: 'invalid.jpg',
        quantity: 1
      },
      null,
      undefined,
      {
        id: 2,
        price: 39.99,
        image: 'another.jpg',
        quantity: 1
      }
    ];
    renderCartPage({ cartItems: mixedItems });
    
    // Only the valid item should be displayed
    expect(screen.getByText('Valid Product')).toBeInTheDocument();
    expect(screen.getByText('Shopping Cart (1 items)')).toBeInTheDocument();
    
    // Total should only include the valid item
    const totalElement = screen.getAllByText('$29.99').find(
      element => element.closest('.makeStyles-totalAmount-379')
    );
    expect(totalElement).toBeInTheDocument();
  });

  test('handles alternative image error scenarios', () => {
    const itemWithInvalidImage = [{
      id: 1,
      title: 'Product with bad image',
      price: 29.99,
      image: null,
      quantity: 1
    }];
    renderCartPage({ cartItems: itemWithInvalidImage });
    const img = screen.getByAltText('Product with bad image');
    expect(img.src).toContain('placeholder.jpg');
    fireEvent.error(img);
    expect(img.src).toContain('placeholder.jpg');
  });

  test('handles image source fallback logic', () => {
    // Test the item?.image || 'placeholder.jpg' logic explicitly
    const items = [
      { id: 1, title: 'Product', price: 10, quantity: 1, image: 'test.jpg' }, // Has image
      { id: 2, title: 'Product', price: 10, quantity: 1 }, // No image property at all
      { id: 3, title: 'Product', price: 10, quantity: 1, image: undefined }, // Undefined image
      { id: 4, title: 'Product', price: 10, quantity: 1, image: null }, // Null image
      { id: 5, title: 'Product', price: 10, quantity: 1, image: '' }, // Empty string image
    ];
    
    const { container } = renderCartPage({ cartItems: items });
    const images = container.getElementsByTagName('img');
    
    // First image should have the provided URL
    expect(images[0].src).toContain('test.jpg');
    
    // All other images should show placeholder
    for (let i = 1; i < images.length; i++) {
      expect(images[i].src).toContain('placeholder.jpg');
    }
  });

  test('handles various image source scenarios', () => {
    const itemsWithDifferentImages = [
      {
        id: 1,
        title: 'Product with undefined image',
        price: 29.99,
        image: undefined,
        quantity: 1
      },
      {
        id: 2,
        title: 'Product with empty string image',
        price: 39.99,
        image: '',
        quantity: 1
      },
      {
        id: 3,
        title: 'Product with invalid image URL',
        price: 49.99,
        image: 'invalid://image.url',
        quantity: 1
      },
      {
        id: 4,
        title: 'Product with valid image URL',
        price: 59.99,
        image: 'https://example.com/image.jpg',
        quantity: 1
      }
    ];

    const { rerender } = renderCartPage({ cartItems: itemsWithDifferentImages });
    const images = screen.getAllByRole('img');
    
    // Test explicitly for both branches of the image source condition
    expect(images[0].src).toContain('placeholder.jpg'); // undefined case
    expect(images[1].src).toContain('placeholder.jpg'); // empty string case
    expect(images[2].src).toContain('invalid://image.url'); // Should use provided URL initially
    expect(images[3].src).toContain('https://example.com/image.jpg'); // Should use provided URL

    // Force errors on all images to ensure error handling
    images.forEach(img => {
      fireEvent.error(img);
      expect(img.src).toContain('placeholder.jpg');
    });

    // Test error handling with item.image present but failing to load
    const testItem = {
      id: 5,
      title: 'Test Product',
      price: 79.99,
      image: 'valid-but-failing.jpg',
      quantity: 1
    };

    rerender(<ThemeProvider theme={theme}>
      <CartPage
        cartItems={[testItem]}
        onUpdateQuantity={mockOnUpdateQuantity}
        onRemove={mockOnRemoveItem}
        onCheckout={mockOnCheckout}
      />
    </ThemeProvider>);

    const newImage = screen.getAllByRole('img')[0];
    expect(newImage.src).toContain('valid-but-failing.jpg'); // Should use provided URL initially
    fireEvent.error(newImage);
    expect(newImage.src).toContain('placeholder.jpg'); // Should switch to placeholder after error

    // Test with explicit null value
    rerender(<ThemeProvider theme={theme}>
      <CartPage
        cartItems={[{ ...testItem, image: null }]}
        onUpdateQuantity={mockOnUpdateQuantity}
        onRemove={mockOnRemoveItem}
        onCheckout={mockOnCheckout}
      />
    </ThemeProvider>);

    const nullImage = screen.getAllByRole('img')[0];
    expect(nullImage.src).toContain('placeholder.jpg');
  });

  test('handles null and empty cart edge cases', () => {
    // Test with null cartItems
    renderCartPage({ cartItems: null });
    expect(screen.getByText(/Your cart is empty/i)).toBeInTheDocument();
    
    // Cleanup and re-render with empty array
    cleanup();
    renderCartPage({ cartItems: [] });
    expect(screen.getByText(/Your cart is empty/i)).toBeInTheDocument();
    
    // Cleanup and re-render with array containing only invalid items
    cleanup();
    renderCartPage({ cartItems: [null, undefined, {}, { title: null }] });
    expect(screen.getByText(/Your cart is empty/i)).toBeInTheDocument();
  });

  test('verifies quantity controls with multiple items', () => {
    const multipleItems = [
      {
        id: 1,
        title: 'Product 1',
        price: 10.00,
        quantity: 1,
        image: 'test1.jpg'
      },
      {
        id: 2,
        title: 'Product 2',
        price: 20.00,
        quantity: 2,
        image: 'test2.jpg'
      }
    ];

    renderCartPage({ cartItems: multipleItems });

    // Test decreasing quantity to zero on first item
    const removeButtons = screen.getAllByTestId('RemoveIcon');
    fireEvent.click(removeButtons[0]);
    expect(mockOnRemoveItem).toHaveBeenCalledWith(1);

    // Test increasing quantity on second item
    const addButtons = screen.getAllByTestId('AddIcon');
    fireEvent.click(addButtons[1]);
    expect(mockOnUpdateQuantity).toHaveBeenCalledWith(2, 3);

    // Test decreasing quantity on second item
    fireEvent.click(removeButtons[1]);
    expect(mockOnUpdateQuantity).toHaveBeenCalledWith(2, 1);
  });
});
