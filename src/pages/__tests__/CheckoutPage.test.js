// pages/CheckoutPage.test.js
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { ThemeProvider } from '@mui/styles';
import { createTheme } from '@mui/material/styles';
import CheckoutPage from '../CheckoutPage';

const theme = createTheme();

const mockCartItems = [
  {
    id: 1,
    title: 'Product 1',
    price: 10.99,
    image: 'https://via.placeholder.com/150',
    quantity: 2
  }
];

describe('CheckoutPage Component', () => {
  const mockOnSubmit = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  const renderCheckoutPage = (props = {}) => {
    const defaultProps = {
      cartItems: mockCartItems,
      onSubmit: mockOnSubmit,
      loading: false,
      ...props,
    };

    return render(
      <ThemeProvider theme={theme}>
        <CheckoutPage {...defaultProps} />
      </ThemeProvider>
    );
  };

  test('renders page title', () => {
    renderCheckoutPage();
    expect(screen.getByText('Checkout')).toBeInTheDocument();
  });

  test('renders order summary section', () => {
    renderCheckoutPage();
    expect(screen.getByText('Order Summary')).toBeInTheDocument();
  });

  test('renders payment details section', () => {
    renderCheckoutPage();
    expect(screen.getByText('Payment Details')).toBeInTheDocument();
  });

  test('displays all form fields', () => {
    renderCheckoutPage();
    expect(screen.getByLabelText(/Full Name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/City/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/ZIP Code/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Card Number/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/CVV/i)).toBeInTheDocument();
  });

  test('displays order items in summary', () => {
    renderCheckoutPage();
    expect(screen.getByText('Product 1')).toBeInTheDocument();
    expect(screen.getByText('Qty: 2')).toBeInTheDocument();
  });

  test('calculates and displays total', () => {
  renderCheckoutPage();
  const totalElements = screen.getAllByText('$21.98');
  expect(totalElements.length).toBeGreaterThan(0);
  });

  test('shows validation errors on empty form submission', async () => {
    renderCheckoutPage();
    const submitButton = screen.getByText('Place Order');
    
    fireEvent.click(submitButton);
    
    await waitFor(() => {
      expect(screen.getByText('Name is required')).toBeInTheDocument();
    });
  });

  test('validates email format', async () => {
    renderCheckoutPage();
    const emailInput = screen.getByLabelText(/Email/i);
    
    fireEvent.change(emailInput, { target: { value: 'invalid-email' } });
    fireEvent.click(screen.getByText('Place Order'));
    
    await waitFor(() => {
      expect(screen.getByText('Valid email is required')).toBeInTheDocument();
    });
  });

  test('validates card number format', async () => {
    renderCheckoutPage();
    const cardInput = screen.getByLabelText(/Card Number/i);
    
    fireEvent.change(cardInput, { target: { value: '123' } });
    fireEvent.click(screen.getByText('Place Order'));
    
    await waitFor(() => {
      expect(screen.getByText('16-digit card number required')).toBeInTheDocument();
    });
  });

  test('validates CVV format', async () => {
    renderCheckoutPage();
    const cvvInput = screen.getByLabelText(/CVV/i);
    
    fireEvent.change(cvvInput, { target: { value: '1' } });
    fireEvent.click(screen.getByText('Place Order'));
    
    await waitFor(() => {
      expect(screen.getByText('Valid CVV required')).toBeInTheDocument();
    });
  });

  test('calls onSubmit with valid data', async () => {
    renderCheckoutPage();
    
    fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: 'John Doe' } });
    fireEvent.change(screen.getByLabelText(/Email/i), { target: { value: 'john@example.com' } });
    fireEvent.change(screen.getByLabelText(/Address/i), { target: { value: '123 Main St' } });
    fireEvent.change(screen.getByLabelText(/City/i), { target: { value: 'New York' } });
    fireEvent.change(screen.getByLabelText(/ZIP Code/i), { target: { value: '10001' } });
    fireEvent.change(screen.getByLabelText(/Card Number/i), { target: { value: '1234567890123456' } });
    fireEvent.change(screen.getByLabelText(/CVV/i), { target: { value: '123' } });
    
    fireEvent.click(screen.getByText('Place Order'));
    
    await waitFor(() => {
      expect(mockOnSubmit).toHaveBeenCalled();
    });
  });

  test('displays loading state during submission', () => {
    renderCheckoutPage({ loading: true });
    expect(screen.getByText('Processing...')).toBeInTheDocument();
  });

  test('disables submit button when loading', () => {
    renderCheckoutPage({ loading: true });
    const submitButton = screen.getByRole('button', { name: /Processing/i });
    expect(submitButton).toBeDisabled();
  });

  test('displays free shipping', () => {
    renderCheckoutPage();
    expect(screen.getByText('Free')).toBeInTheDocument();
  });

  test('clears field error when field is changed', async () => {
    renderCheckoutPage();
    
    // First trigger the error
    const submitButton = screen.getByText('Place Order');
    fireEvent.click(submitButton);
    
    await waitFor(() => {
      expect(screen.getByText('Name is required')).toBeInTheDocument();
    });
    
    // Now change the field
    const nameInput = screen.getByLabelText(/Full Name/i);
    fireEvent.change(nameInput, { target: { value: 'John Doe' } });
    
    // The error should be cleared
    expect(screen.queryByText('Name is required')).not.toBeInTheDocument();
  });

  test('prevents non-numeric input in card number field', () => {
    renderCheckoutPage();
    const cardInput = screen.getByLabelText(/Card Number/i);
    
    fireEvent.change(cardInput, { target: { value: 'abc123def456' } });
    expect(cardInput.value).toBe('123456');
  });

  test('prevents non-numeric input in CVV field', () => {
    renderCheckoutPage();
    const cvvInput = screen.getByLabelText(/CVV/i);
    
    fireEvent.change(cvvInput, { target: { value: 'abc123def' } });
    expect(cvvInput.value).toBe('123');
  });

  test('validates zip code format', async () => {
    renderCheckoutPage();
    const zipInput = screen.getByLabelText(/ZIP Code/i);
    
    fireEvent.change(zipInput, { target: { value: '123' } });
    fireEvent.click(screen.getByText('Place Order'));
    
    await waitFor(() => {
      expect(screen.getByText('Valid ZIP code is required')).toBeInTheDocument();
    });
  });

  test('validates address field', async () => {
    renderCheckoutPage();
    const addressInput = screen.getByLabelText(/Address/i);
    
    // Empty address
    fireEvent.change(addressInput, { target: { value: '' } });
    fireEvent.click(screen.getByText('Place Order'));
    
    await waitFor(() => {
      expect(screen.getByText('Address is required')).toBeInTheDocument();
    });
  });

  test('validates city field', async () => {
    renderCheckoutPage();
    const cityInput = screen.getByLabelText(/City/i);
    
    // Empty city
    fireEvent.change(cityInput, { target: { value: '' } });
    fireEvent.click(screen.getByText('Place Order'));
    
    await waitFor(() => {
      expect(screen.getByText('City is required')).toBeInTheDocument();
    });
  });

  test('shows multiple validation errors simultaneously', async () => {
    renderCheckoutPage();
    
    // Submit the form without filling any fields
    fireEvent.click(screen.getByText('Place Order'));
    
    await waitFor(() => {
      expect(screen.getByText('Name is required')).toBeInTheDocument();
      expect(screen.getByText('Valid email is required')).toBeInTheDocument();
      expect(screen.getByText('Address is required')).toBeInTheDocument();
      expect(screen.getByText('City is required')).toBeInTheDocument();
      expect(screen.getByText('Valid ZIP code is required')).toBeInTheDocument();
      expect(screen.getByText('16-digit card number required')).toBeInTheDocument();
      expect(screen.getByText('Valid CVV required')).toBeInTheDocument();
    });
  });

  test('handles empty cart', () => {
    renderCheckoutPage({ cartItems: [] });
    const totalAmountText = screen.getAllByText('$0.00').find(
      element => element.className.includes('totalAmount')
    );
    expect(totalAmountText).toBeInTheDocument();
  });

  test('allows form submission after fixing validation errors', async () => {
    renderCheckoutPage();
    
    // First submit with errors
    fireEvent.click(screen.getByText('Place Order'));
    
    await waitFor(() => {
      expect(screen.getByText('Name is required')).toBeInTheDocument();
    });

    // Fix the errors and submit again
    fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: 'John Doe' } });
    fireEvent.change(screen.getByLabelText(/Email/i), { target: { value: 'john@example.com' } });
    fireEvent.change(screen.getByLabelText(/Address/i), { target: { value: '123 Main St' } });
    fireEvent.change(screen.getByLabelText(/City/i), { target: { value: 'New York' } });
    fireEvent.change(screen.getByLabelText(/ZIP Code/i), { target: { value: '10001' } });
    fireEvent.change(screen.getByLabelText(/Card Number/i), { target: { value: '1234567890123456' } });
    fireEvent.change(screen.getByLabelText(/CVV/i), { target: { value: '123' } });

    fireEvent.click(screen.getByText('Place Order'));

    await waitFor(() => {
      expect(mockOnSubmit).toHaveBeenCalledWith({
        name: 'John Doe',
        email: 'john@example.com',
        address: '123 Main St',
        city: 'New York',
        zip: '10001',
        cardNumber: '1234567890123456',
        cvv: '123'
      });
    });
  });

  test('handles max length input fields', async () => {
    renderCheckoutPage();

    // Test card number max length
    const cardInput = screen.getByLabelText(/Card Number/i);
    fireEvent.change(cardInput, { target: { value: '12345678901234567890' } });
    expect(cardInput.value).toBe('1234567890123456');

    // Test CVV max length
    const cvvInput = screen.getByLabelText(/CVV/i);
    fireEvent.change(cvvInput, { target: { value: '12345' } });
    expect(cvvInput.value).toBe('1234');
  });
});