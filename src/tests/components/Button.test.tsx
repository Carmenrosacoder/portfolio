import { render, screen } from '@testing-library/react';
import { Button } from '@mui/material';
import { describe, it, expect, vi } from 'vitest';
import { ThemeProvider } from '../../context/ThemeContext';

const renderWithTheme = (component: React.ReactElement) => {
  return render(
    <ThemeProvider>
      {component}
    </ThemeProvider>
  );
};

describe('Button component', () => {
  it('renders button with text', () => {
    renderWithTheme(<Button>Click me</Button>);
    expect(screen.getByText(/click me/i)).toBeInTheDocument();
  });

  it('calls onClick handler when clicked', () => {
    const handleClick = vi.fn();

    const { getByRole } = renderWithTheme(<Button onClick={handleClick}>Click me</Button>);
    const button = getByRole('button');
    button.click();

    expect(handleClick).toHaveBeenCalledOnce();
  });

  it('is disabled when disabled prop is true', () => {
    renderWithTheme(<Button disabled>Disabled Button</Button>);
    expect(screen.getByRole('button')).toBeDisabled();
  });

  it('applies variant styling correctly', () => {
    renderWithTheme(<Button variant="contained">Contained Button</Button>);
    const button = screen.getByRole('button');
    expect(button).toHaveClass('MuiButton-contained');
  });

  it('renders different button variants', () => {
    const { rerender } = renderWithTheme(<Button variant="contained">Test</Button>);
    expect(screen.getByRole('button')).toHaveClass('MuiButton-contained');

    rerender(
      <ThemeProvider>
        <Button variant="outlined">Test</Button>
      </ThemeProvider>
    );
    expect(screen.getByRole('button')).toHaveClass('MuiButton-outlined');
  });
});