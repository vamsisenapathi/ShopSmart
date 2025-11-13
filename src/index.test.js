import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

// Mocks
const mockRender = jest.fn();
const mockCreateRoot = jest.fn(() => ({ render: mockRender }));

jest.mock('react-dom/client', () => ({
  createRoot: (container) => mockCreateRoot(container)
}));

// Mock App component to avoid rendering its content
jest.mock('./App', () => {
  const MockApp = () => <div>Mock App</div>;
  return MockApp;
});

describe('Index', () => {
  let rootElement;

  beforeEach(() => {
    // Reset all mocks
    jest.clearAllMocks();
    
    // Create a fresh root element for each test
    rootElement = document.createElement('div');
    rootElement.id = 'root';
    document.body.appendChild(rootElement);
  });

  afterEach(() => {
    // Clean up after each test
    document.body.removeChild(rootElement);
  });

  it('renders App component in StrictMode within root element', () => {
    // Require index.js with a fresh context
    jest.isolateModules(() => {
      require('./index.js');
    });
    
    // Verify createRoot was called with the root element
    expect(mockCreateRoot).toHaveBeenCalledWith(rootElement);
    
    // Verify render was called with StrictMode wrapping App
    expect(mockRender).toHaveBeenCalledTimes(1);
    const renderedElement = mockRender.mock.calls[0][0];
    expect(renderedElement.type).toBe(React.StrictMode);
    expect(renderedElement.props.children.type).toBe(App);
  });
});