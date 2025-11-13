import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { ThemeProvider } from '@mui/styles';
import { createTheme } from '@mui/material/styles';
import Notification from '../Notification';

const theme = createTheme();

describe('Notification Component', () => {
  const mockOnClose = jest.fn();

  const renderNotification = (props = {}) => {
    const defaultProps = {
      message: 'Test notification',
      type: 'success',
      onClose: mockOnClose,
      ...props,
    };

    return render(
      <ThemeProvider theme={theme}>
        <Notification {...defaultProps} />
      </ThemeProvider>
    );
  };

  beforeEach(() => {
    jest.clearAllMocks();
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test('renders the message', () => {
    renderNotification();
    expect(screen.getByText('Test notification')).toBeInTheDocument();
  });

  test('renders success alert for success type', () => {
    renderNotification({ type: 'success' });
    expect(screen.getByRole('alert')).toHaveClass('MuiAlert-standardSuccess');
  });

  test('renders error alert for error type', () => {
    renderNotification({ type: 'error' });
    expect(screen.getByRole('alert')).toHaveClass('MuiAlert-standardError');
  });

  test('calls onClose when close button is clicked', () => {
    renderNotification();
    const closeButton = screen.getByRole('button', { name: /close/i });
    fireEvent.click(closeButton);
    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });

  test('automatically closes after 3 seconds', () => {
    renderNotification();
    
    act(() => {
      jest.advanceTimersByTime(3000);
    });
    
    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });

  test('clears timeout on unmount', () => {
    const { unmount } = renderNotification();
    unmount();
    
    act(() => {
      jest.advanceTimersByTime(3000);
    });
    
    expect(mockOnClose).not.toHaveBeenCalled();
  });
});