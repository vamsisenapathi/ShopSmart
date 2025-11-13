import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { ThemeProvider } from '@mui/styles';
import { createTheme } from '@mui/material/styles';
import Header from '../Header';

const theme = createTheme();

describe('Header Component', () => {
  const mockOnMenuToggle = jest.fn();
  const mockOnCartClick = jest.fn();

  const renderHeader = (props = {}) => {
    const defaultProps = {
      cartCount: 0,
      onMenuToggle: mockOnMenuToggle,
      onCartClick: mockOnCartClick,
      currentPage: 'Home',
      ...props,
    };

    return render(
      <ThemeProvider theme={theme}>
        <Header {...defaultProps} />
      </ThemeProvider>
    );
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders the shop name', () => {
    renderHeader();
    expect(screen.getByText('🛒 ShopEase')).toBeInTheDocument();
  });

  test('displays current page name', () => {
    renderHeader({ currentPage: 'Products' });
    expect(screen.getByText('Products')).toBeInTheDocument();
  });

  test('shows correct cart count', () => {
    renderHeader({ cartCount: 5 });
    const cartBadge = screen.getByTestId('ShoppingCartIcon').closest('span').querySelector('span.MuiBadge-badge');
    expect(cartBadge).toHaveTextContent('5');
  });

  test('calls onMenuToggle when menu button is clicked', () => {
    renderHeader();
    const menuButton = screen.getByRole('button', { name: /menu/i });
    fireEvent.click(menuButton);
    expect(mockOnMenuToggle).toHaveBeenCalledTimes(1);
  });

  test('calls onCartClick when cart button is clicked', () => {
    renderHeader();
    const cartButton = screen.getByTestId('ShoppingCartIcon').closest('button');
    fireEvent.click(cartButton);
    expect(mockOnCartClick).toHaveBeenCalledTimes(1);
  });

  test('menu button has correct styling class', () => {
    renderHeader();
    const menuButton = screen.getByTestId('MenuIcon').closest('button');
    expect(menuButton.className).toMatch(/makeStyles-menuButton-/);
  });

  test('shows zero cart count when no items', () => {
    renderHeader({ cartCount: 0 });
    const cartBadge = screen.getByTestId('ShoppingCartIcon').closest('span').querySelector('span.MuiBadge-badge');
    expect(cartBadge).toHaveClass('MuiBadge-invisible');
  });
});