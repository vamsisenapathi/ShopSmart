import React from 'react';
import { render, screen } from '@testing-library/react';
import { ThemeProvider } from '@mui/styles';
import { createTheme } from '@mui/material/styles';
import OrdersPage from '../OrdersPage';

const theme = createTheme();

describe('OrdersPage Component', () => {
  const mockOrders = [
    {
      orderId: 'ORD123',
      date: '2025-10-13',
      items: [
        {
          id: 1,
          title: 'Test Product',
          price: 99.99,
          image: 'test-image.jpg',
          quantity: 2
        }
      ],
      total: 199.98
    }
  ];

  const renderOrdersPage = (props = {}) => {
    const defaultProps = {
      orders: mockOrders,
      ...props,
    };

    return render(
      <ThemeProvider theme={theme}>
        <OrdersPage {...defaultProps} />
      </ThemeProvider>
    );
  };

  test('renders orders page title', () => {
    renderOrdersPage();
    expect(screen.getByText('My Orders')).toBeInTheDocument();
  });

  test('displays empty orders message when no orders', () => {
    renderOrdersPage({ orders: [] });
    expect(screen.getByText('No orders yet')).toBeInTheDocument();
    expect(screen.getByText('Your order history will appear here')).toBeInTheDocument();
    expect(screen.getByTestId('LocalShippingIcon')).toBeInTheDocument();
  });

  test('displays order ID correctly', () => {
    renderOrdersPage();
    expect(screen.getByText('Order #ORD123')).toBeInTheDocument();
  });

  test('displays order date with correct format', () => {
    renderOrdersPage();
    const date = new Date('2025-10-13').toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
    expect(screen.getByText(date)).toBeInTheDocument();
  });

  test('displays completed status chip', () => {
    renderOrdersPage();
    const statusChip = screen.getByText('✓ Completed').closest('.MuiChip-root');
    expect(statusChip).toBeInTheDocument();
    expect(statusChip).toHaveClass('MuiChip-root');
    expect(statusChip).toHaveStyle({ backgroundColor: '#4caf50' });
  });

  test('displays order items with correct information', () => {
    renderOrdersPage();
    expect(screen.getByText('Test Product')).toBeInTheDocument();
    expect(screen.getByText('Qty: 2')).toBeInTheDocument();
    const orderItemPrice = screen.getAllByText('$199.98')[0]; // Get first price element (item price)
    expect(orderItemPrice).toBeInTheDocument();
  });

  test('displays order total section correctly', () => {
    renderOrdersPage();
    expect(screen.getByText('Total:')).toBeInTheDocument();
    expect(screen.getAllByText('$199.98')[1]).toBeInTheDocument(); // Order total
  });

  test('displays order item image correctly', () => {
    renderOrdersPage();
    const image = screen.getByRole('img', { name: 'Test Product' });
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute('src', 'test-image.jpg');
    const classes = Array.from(image.classList);
    expect(classes.some(cls => cls.startsWith('makeStyles-orderItemImage-'))).toBe(true);
  });

  test('handles multiple orders correctly', () => {
    const multipleOrders = [
      mockOrders[0],
      {
        orderId: 'ORD124',
        date: '2025-10-14',
        items: [
          {
            id: 2,
            title: 'Another Product',
            price: 49.99,
            image: 'another-image.jpg',
            quantity: 1
          }
        ],
        total: 49.99
      }
    ];

    renderOrdersPage({ orders: multipleOrders });
    expect(screen.getByText('Order #ORD123')).toBeInTheDocument();
    expect(screen.getByText('Order #ORD124')).toBeInTheDocument();
    expect(screen.getAllByText('✓ Completed')).toHaveLength(2);
  });

  test('empty orders container has correct styling', () => {
    renderOrdersPage({ orders: [] });
    const container = screen.getByText('No orders yet').closest('.MuiPaper-root');
    const classes = Array.from(container.classList);
    expect(classes.some(cls => cls.startsWith('makeStyles-emptyOrders-'))).toBe(true);
  });
});