import { render, screen } from '@testing-library/react';
import Home from './page';

describe('Home Page Integration', () => {
  it('should render the home page with all components', () => {
    render(<Home />);

    expect(screen.getByText('Testing Strategies Demo')).toBeInTheDocument();
    expect(screen.getByText('Counter Component')).toBeInTheDocument();
    expect(screen.getByText('Todo List')).toBeInTheDocument();
  });

  it('should display testing information section', () => {
    render(<Home />);

    expect(screen.getByText('Test Coverage')).toBeInTheDocument();
    expect(screen.getByText(/Unit Tests:/)).toBeInTheDocument();
    expect(screen.getByText(/Component Tests:/)).toBeInTheDocument();
    expect(screen.getByText(/E2E Tests:/)).toBeInTheDocument();
  });

  it('should render both Counter and TodoList components', () => {
    render(<Home />);

    expect(screen.getByTestId('counter')).toBeInTheDocument();
    expect(screen.getByTestId('todo-list')).toBeInTheDocument();
  });
});
