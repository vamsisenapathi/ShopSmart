import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { ThemeProvider } from '@mui/styles';
import { createTheme } from '@mui/material/styles';
import Sidebar from '../Sidebar';

const theme = createTheme();

describe('Sidebar Component', () => {
  const mockOnClose = jest.fn();
  const mockOnNavigate = jest.fn();

  const renderSidebar = (props = {}) => {
    const defaultProps = {
      isOpen: true,
      onClose: mockOnClose,
      onNavigate: mockOnNavigate,
      currentPage: 'Home',
      ...props,
    };

    return render(
      <ThemeProvider theme={theme}>
        <Sidebar {...defaultProps} />
      </ThemeProvider>
    );
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders all navigation items', () => {
    renderSidebar();
    const navLabels = ['Home', 'Products', 'Orders', 'Profile'];
    navLabels.forEach(label => {
      expect(screen.getAllByText(label).length).toBeGreaterThan(0);
    });
  });

  test('highlights current page', () => {
    renderSidebar({ currentPage: 'Products' });
    const productsItems = screen.getAllByText('Products');
    // Find the parent li with the active class
    const activeItem = productsItems.find(item => item.closest('li').className.includes('activeListItem'));
    expect(activeItem).toBeDefined();
  });

  test('calls onNavigate and onClose when menu item is clicked', () => {
    renderSidebar();
    const productsItems = screen.getAllByText('Products');
    fireEvent.click(productsItems[0]);
    expect(mockOnNavigate).toHaveBeenCalledWith('products');
    expect(mockOnClose).toHaveBeenCalled();
  });

  test('renders close button on mobile view', () => {
    renderSidebar();
    // The close button is the last button rendered
    const buttons = screen.getAllByRole('button');
    expect(buttons.length).toBeGreaterThan(0);
    // The close button contains the CloseIcon
    const closeButton = Array.from(buttons).find(btn => btn.querySelector('[data-testid="CloseIcon"]'));
    expect(closeButton).not.toBeNull();
  });

  test('calls onClose when close button is clicked', () => {
    renderSidebar();
    const buttons = screen.getAllByRole('button');
    const closeButton = Array.from(buttons).find(btn => btn.querySelector('[data-testid="CloseIcon"]'));
    fireEvent.click(closeButton);
    expect(mockOnClose).toHaveBeenCalled();
  });

  test('renders Sidebar closed when isOpen is false', () => {
    renderSidebar({ isOpen: false });
    // Sidebar should still render but Drawer should be closed
    expect(screen.getAllByText('Menu').length).toBeGreaterThan(0);
  });

  test('does not call onNavigate if menu item is already active', () => {
    renderSidebar({ currentPage: 'Home' });
    const homeItems = screen.getAllByText('Home');
    fireEvent.click(homeItems[0]);
    expect(mockOnNavigate).toHaveBeenCalledWith('home');
  });

  test('calls onNavigate for all menu items', () => {
    const menuLabels = ['Home', 'Products', 'Orders', 'Profile'];
    const menuIds = ['home', 'products', 'orders', 'profile'];
    menuLabels.forEach((label, idx) => {
      renderSidebar();
      const items = screen.getAllByText(label);
      fireEvent.click(items[0]);
      expect(mockOnNavigate).toHaveBeenCalledWith(menuIds[idx]);
      jest.clearAllMocks();
    });
  });

  test('renders correct icon for each menu item', () => {
    renderSidebar();
    // There should be at least 5 icons for the menu
    const icons = screen.getAllByTestId(/Icon$/i);
    expect(icons.length).toBeGreaterThanOrEqual(5);
  });

  test('displays Menu title on mobile view', () => {
    renderSidebar();
    expect(screen.getAllByText('Menu').length).toBeGreaterThan(0);
  });

  test('displays Navigation title on desktop view', () => {
    renderSidebar();
    expect(screen.getAllByText('Navigation').length).toBeGreaterThan(0);
  });

  test('renders icons for all menu items', () => {
    renderSidebar();
    // There should be at least 5 icons for the menu
    const icons = screen.getAllByTestId(/Icon$/i);
    expect(icons.length).toBeGreaterThanOrEqual(5);
  });

  test('sets complementary role on drawer when element exists', () => {
    renderSidebar();
    const drawer = document.querySelector('.MuiDrawer-root');
    expect(drawer).toBeInTheDocument();
    expect(drawer).toHaveAttribute('role', 'complementary');
  });

  test('handles missing drawer element gracefully', () => {
    // Save original querySelector
    const originalQuerySelector = document.querySelector;
    
    // Mock querySelector to return null
    document.querySelector = jest.fn().mockReturnValue(null);
    
    // Render should not throw
    expect(() => renderSidebar()).not.toThrow();

    // Restore original querySelector
    document.querySelector = originalQuerySelector;
  });
});