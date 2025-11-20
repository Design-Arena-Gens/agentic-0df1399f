import { render, screen, fireEvent, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TodoList from './TodoList';

describe('TodoList Component', () => {
  it('should render empty todo list', () => {
    render(<TodoList />);
    expect(screen.getByTestId('todo-list')).toBeInTheDocument();
    expect(screen.getByTestId('stats')).toHaveTextContent('Total: 0 | Completed: 0');
  });

  it('should add a new todo', async () => {
    const user = userEvent.setup();
    render(<TodoList />);

    const input = screen.getByTestId('todo-input');
    const addButton = screen.getByTestId('add-button');

    await user.type(input, 'New Todo');
    await user.click(addButton);

    expect(screen.getByText('New Todo')).toBeInTheDocument();
    expect(screen.getByTestId('stats')).toHaveTextContent('Total: 1 | Completed: 0');
  });

  it('should not add empty todo', async () => {
    const user = userEvent.setup();
    render(<TodoList />);

    const addButton = screen.getByTestId('add-button');
    await user.click(addButton);

    expect(screen.getByTestId('stats')).toHaveTextContent('Total: 0');
  });

  it('should toggle todo completion', async () => {
    const user = userEvent.setup();
    render(<TodoList />);

    const input = screen.getByTestId('todo-input');
    await user.type(input, 'Test Todo');
    await user.click(screen.getByTestId('add-button'));

    const todoItems = screen.getByTestId('todo-items');
    const checkbox = within(todoItems).getByRole('checkbox');

    expect(checkbox).not.toBeChecked();
    await user.click(checkbox);
    expect(checkbox).toBeChecked();
    expect(screen.getByTestId('stats')).toHaveTextContent('Completed: 1');
  });

  it('should delete a todo', async () => {
    const user = userEvent.setup();
    render(<TodoList />);

    const input = screen.getByTestId('todo-input');
    await user.type(input, 'Delete Me');
    await user.click(screen.getByTestId('add-button'));

    expect(screen.getByText('Delete Me')).toBeInTheDocument();

    const todoItems = screen.getByTestId('todo-items');
    const deleteButton = within(todoItems).getByText('Delete');
    await user.click(deleteButton);

    expect(screen.queryByText('Delete Me')).not.toBeInTheDocument();
    expect(screen.getByTestId('stats')).toHaveTextContent('Total: 0');
  });

  it('should add todo on Enter key press', async () => {
    const user = userEvent.setup();
    render(<TodoList />);

    const input = screen.getByTestId('todo-input');
    await user.type(input, 'Quick Todo{Enter}');

    expect(screen.getByText('Quick Todo')).toBeInTheDocument();
  });

  it('should clear input after adding todo', async () => {
    const user = userEvent.setup();
    render(<TodoList />);

    const input = screen.getByTestId('todo-input') as HTMLInputElement;
    await user.type(input, 'Test');
    await user.click(screen.getByTestId('add-button'));

    expect(input.value).toBe('');
  });

  it('should handle multiple todos', async () => {
    const user = userEvent.setup();
    render(<TodoList />);

    const input = screen.getByTestId('todo-input');

    await user.type(input, 'Todo 1');
    await user.click(screen.getByTestId('add-button'));

    await user.type(input, 'Todo 2');
    await user.click(screen.getByTestId('add-button'));

    expect(screen.getByText('Todo 1')).toBeInTheDocument();
    expect(screen.getByText('Todo 2')).toBeInTheDocument();
    expect(screen.getByTestId('stats')).toHaveTextContent('Total: 2');
  });
});
