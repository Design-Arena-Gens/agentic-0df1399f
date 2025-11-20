import { test, expect } from '@playwright/test';

test.describe('Home Page E2E Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should display the main heading', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Testing Strategies Demo' })).toBeVisible();
  });

  test('should have both Counter and TodoList components', async ({ page }) => {
    await expect(page.getByText('Counter Component')).toBeVisible();
    await expect(page.getByText('Todo List')).toBeVisible();
  });
});

test.describe('Counter E2E Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should increment counter', async ({ page }) => {
    const countDisplay = page.getByTestId('count-display');
    await expect(countDisplay).toHaveText('Count: 0');

    await page.getByTestId('increment-button').click();
    await expect(countDisplay).toHaveText('Count: 1');

    await page.getByTestId('increment-button').click();
    await expect(countDisplay).toHaveText('Count: 2');
  });

  test('should decrement counter', async ({ page }) => {
    const countDisplay = page.getByTestId('count-display');

    await page.getByTestId('decrement-button').click();
    await expect(countDisplay).toHaveText('Count: -1');
  });

  test('should reset counter', async ({ page }) => {
    const countDisplay = page.getByTestId('count-display');

    await page.getByTestId('increment-button').click();
    await page.getByTestId('increment-button').click();
    await expect(countDisplay).toHaveText('Count: 2');

    await page.getByTestId('reset-button').click();
    await expect(countDisplay).toHaveText('Count: 0');
  });

  test('should handle multiple increments and decrements', async ({ page }) => {
    const countDisplay = page.getByTestId('count-display');

    await page.getByTestId('increment-button').click();
    await page.getByTestId('increment-button').click();
    await page.getByTestId('increment-button').click();
    await expect(countDisplay).toHaveText('Count: 3');

    await page.getByTestId('decrement-button').click();
    await expect(countDisplay).toHaveText('Count: 2');
  });
});

test.describe('TodoList E2E Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should add a new todo', async ({ page }) => {
    const input = page.getByTestId('todo-input');
    const addButton = page.getByTestId('add-button');

    await input.fill('Buy groceries');
    await addButton.click();

    await expect(page.getByText('Buy groceries')).toBeVisible();
    await expect(page.getByTestId('stats')).toHaveText('Total: 1 | Completed: 0');
  });

  test('should add multiple todos', async ({ page }) => {
    const input = page.getByTestId('todo-input');
    const addButton = page.getByTestId('add-button');

    await input.fill('First todo');
    await addButton.click();

    await input.fill('Second todo');
    await addButton.click();

    await expect(page.getByText('First todo')).toBeVisible();
    await expect(page.getByText('Second todo')).toBeVisible();
    await expect(page.getByTestId('stats')).toHaveText('Total: 2 | Completed: 0');
  });

  test('should complete a todo', async ({ page }) => {
    const input = page.getByTestId('todo-input');
    await input.fill('Complete this task');
    await page.getByTestId('add-button').click();

    const checkbox = page.getByRole('checkbox').first();
    await checkbox.check();

    await expect(checkbox).toBeChecked();
    await expect(page.getByTestId('stats')).toHaveText('Total: 1 | Completed: 1');
  });

  test('should delete a todo', async ({ page }) => {
    const input = page.getByTestId('todo-input');
    await input.fill('Delete me');
    await page.getByTestId('add-button').click();

    await expect(page.getByText('Delete me')).toBeVisible();

    await page.getByText('Delete').first().click();

    await expect(page.getByText('Delete me')).not.toBeVisible();
    await expect(page.getByTestId('stats')).toHaveText('Total: 0 | Completed: 0');
  });

  test('should add todo by pressing Enter', async ({ page }) => {
    const input = page.getByTestId('todo-input');
    await input.fill('Quick todo');
    await input.press('Enter');

    await expect(page.getByText('Quick todo')).toBeVisible();
  });

  test('should not add empty todo', async ({ page }) => {
    await page.getByTestId('add-button').click();
    await expect(page.getByTestId('stats')).toHaveText('Total: 0 | Completed: 0');
  });

  test('should handle complete workflow', async ({ page }) => {
    const input = page.getByTestId('todo-input');

    // Add first todo
    await input.fill('Task 1');
    await page.getByTestId('add-button').click();

    // Add second todo
    await input.fill('Task 2');
    await page.getByTestId('add-button').click();

    // Complete first todo
    const checkboxes = page.getByRole('checkbox');
    await checkboxes.first().check();

    // Verify stats
    await expect(page.getByTestId('stats')).toHaveText('Total: 2 | Completed: 1');

    // Delete second todo
    const deleteButtons = page.getByText('Delete');
    await deleteButtons.last().click();

    // Final state
    await expect(page.getByTestId('stats')).toHaveText('Total: 1 | Completed: 1');
    await expect(page.getByText('Task 1')).toBeVisible();
    await expect(page.getByText('Task 2')).not.toBeVisible();
  });
});
