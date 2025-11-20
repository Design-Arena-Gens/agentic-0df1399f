import { render, screen, fireEvent } from '@testing-library/react';
import Counter from './Counter';

describe('Counter Component', () => {
  it('should render with initial count of 0', () => {
    render(<Counter />);
    expect(screen.getByTestId('count-display')).toHaveTextContent('Count: 0');
  });

  it('should render with custom initial count', () => {
    render(<Counter initialCount={10} />);
    expect(screen.getByTestId('count-display')).toHaveTextContent('Count: 10');
  });

  it('should increment count when increment button is clicked', () => {
    render(<Counter />);
    const incrementButton = screen.getByTestId('increment-button');

    fireEvent.click(incrementButton);
    expect(screen.getByTestId('count-display')).toHaveTextContent('Count: 1');

    fireEvent.click(incrementButton);
    expect(screen.getByTestId('count-display')).toHaveTextContent('Count: 2');
  });

  it('should decrement count when decrement button is clicked', () => {
    render(<Counter initialCount={5} />);
    const decrementButton = screen.getByTestId('decrement-button');

    fireEvent.click(decrementButton);
    expect(screen.getByTestId('count-display')).toHaveTextContent('Count: 4');
  });

  it('should reset to initial count when reset button is clicked', () => {
    render(<Counter initialCount={10} />);

    fireEvent.click(screen.getByTestId('increment-button'));
    fireEvent.click(screen.getByTestId('increment-button'));
    expect(screen.getByTestId('count-display')).toHaveTextContent('Count: 12');

    fireEvent.click(screen.getByTestId('reset-button'));
    expect(screen.getByTestId('count-display')).toHaveTextContent('Count: 10');
  });

  it('should use custom step value', () => {
    render(<Counter step={5} />);

    fireEvent.click(screen.getByTestId('increment-button'));
    expect(screen.getByTestId('count-display')).toHaveTextContent('Count: 5');

    fireEvent.click(screen.getByTestId('increment-button'));
    expect(screen.getByTestId('count-display')).toHaveTextContent('Count: 10');
  });

  it('should allow negative counts', () => {
    render(<Counter />);

    fireEvent.click(screen.getByTestId('decrement-button'));
    expect(screen.getByTestId('count-display')).toHaveTextContent('Count: -1');
  });
});
