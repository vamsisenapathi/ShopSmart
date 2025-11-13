import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { ThemeProvider } from '@mui/styles';
import { createTheme } from '@mui/material/styles';
import HomePage from '../HomePage';

const theme = createTheme();

describe('HomePage Component', () => {
  const renderHomePage = () => {
    return render(
      <ThemeProvider theme={theme}>
        <HomePage />
      </ThemeProvider>
    );
  };

  test('renders welcome message', () => {
    renderHomePage();
    expect(screen.getByText('Welcome to ShopEase')).toBeInTheDocument();
    expect(screen.getByText('Your one-stop shop for quality products')).toBeInTheDocument();
  });

  test('displays all features', () => {
    renderHomePage();
    expect(screen.getByText('Wide Selection')).toBeInTheDocument();
    expect(screen.getByText('Easy Shopping')).toBeInTheDocument();
    expect(screen.getByText('Fast Checkout')).toBeInTheDocument();
  });

  test('displays feature descriptions', () => {
    renderHomePage();
    expect(screen.getByText('Browse through our extensive product catalog from FakeStore API')).toBeInTheDocument();
    expect(screen.getByText('Add items to cart with a single click')).toBeInTheDocument();
    expect(screen.getByText('Quick and secure checkout process')).toBeInTheDocument();
  });

  test('displays all categories', () => {
    renderHomePage();
    expect(screen.getByText('Electronics')).toBeInTheDocument();
    expect(screen.getByText('Jewelery')).toBeInTheDocument();
    expect(screen.getByText("Men's Clothing")).toBeInTheDocument();
    expect(screen.getByText("Women's Clothing")).toBeInTheDocument();
  });

  test('renders all feature icons', () => {
    renderHomePage();
    // Find all SVG icons
    const icons = document.querySelectorAll('svg');
    expect(icons.length).toBe(3); // Three feature icons
  });

  test('applies styles to feature cards', () => {
    renderHomePage();
    const featureCards = screen.getAllByTestId('feature-card');
    featureCards.forEach(card => {
      const style = window.getComputedStyle(card);
      expect(style.padding).not.toBe('');
      expect(style.textAlign).toBe('center');
      expect(style.height).toBe('100%');
      expect(style.transition).toContain('all 0.3s ease');
    });
  });

  test('applies styles to category chips', () => {
    renderHomePage();
    const categoryChips = screen.getAllByTestId('category-chip');
    categoryChips.forEach(chip => {
      const style = window.getComputedStyle(chip);
      expect(style.padding).not.toBe('');
      expect(style.textAlign).toBe('center');
      expect(style.cursor).toBe('pointer');
      expect(style.transition).toContain('all 0.3s ease');
    });
  });

  test('arranges features in a grid', () => {
    renderHomePage();
    const gridContainer = document.querySelector('.MuiGrid-container');
    expect(gridContainer).toBeInTheDocument();
    expect(gridContainer.children.length).toBe(3); // Three feature items
  });

  test('renders hero section with proper styling', () => {
    renderHomePage();
    const heroSection = screen.getByTestId('hero-section');
    expect(heroSection.className).toMatch(/makeStyles-hero-/);
    expect(heroSection.className).toContain('MuiPaper-elevation3');
  });

  test('has responsive grid layout', () => {
    renderHomePage();
    const gridContainer = screen.getByTestId('hero-section').closest('.MuiContainer-root');
    expect(gridContainer).toHaveClass('MuiContainer-maxWidthLg');
  });

  test('verifies category grid layout', () => {
    renderHomePage();
    const categoryChips = screen.getAllByTestId('category-chip');
    expect(categoryChips).toHaveLength(4);
  });

  test('displays feature icons with correct colors', () => {
    renderHomePage();
    const [categoryIcon, cartIcon, checkIcon] = document.querySelectorAll('svg');
    expect(categoryIcon).toHaveStyle({ color: 'rgb(63, 81, 181)' }); // #3f51b5
    expect(cartIcon).toHaveStyle({ color: 'rgb(76, 175, 80)' }); // #4caf50
    expect(checkIcon).toHaveStyle({ color: 'rgb(156, 39, 176)' }); // #9c27b0
  });

  test('maintains consistent styling across all feature cards', () => {
    renderHomePage();
    const featureCards = screen.getAllByTestId('feature-card');
    const firstCardStyle = window.getComputedStyle(featureCards[0]);
    
    featureCards.forEach(card => {
      const cardStyle = window.getComputedStyle(card);
      expect(cardStyle.padding).toBe(firstCardStyle.padding);
      expect(cardStyle.textAlign).toBe('center');
      expect(cardStyle.transition).toBe('all 0.3s ease');
    });
  });
});