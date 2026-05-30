import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  // Go to the app homepage before running each individual test case
  await page.goto('http://localhost:3000/');
});

test('Create & Read: Should successfully add a new todo and display it', async ({ page }) => {
  // 1. Create Phase: Fill inputs, select priority, and submit
  await page.getByRole('textbox', { name: 'Task Title' }).fill('Hydration Break');
  await page.getByRole('textbox', { name: 'Description' }).fill('Take a quick hydration break.');
  await page.getByRole('button', { name: 'High' }).click();
  await page.getByRole('button', { name: 'Add Task' }).click();

  // 2. Read Phase: Verify that the task elements are visible on the dashboard
  const todoHeading = page.getByRole('heading', { name: 'Hydration Break' });
  const todoDesc = page.getByText('Take a quick hydration break.');
  await expect(todoHeading).toBeVisible();
  await expect(todoDesc).toBeVisible();
});

test('Persistence: Should persist todos in local storage after a page reload', async ({ page }) => {
  // 1. Create a task
  await page.getByRole('textbox', { name: 'Task Title' }).fill('Workout Session');
  await page.getByRole('textbox', { name: 'Description' }).fill('Evening leg day gym routine.');
  await page.getByRole('button', { name: 'Medium' }).click();
  await page.getByRole('button', { name: 'Add Task' }).click();

  const todoHeading = page.getByRole('heading', { name: 'Workout Session' });
  await expect(todoHeading).toBeVisible();

  // 2. Reload the page
  await page.reload();

  // 3. Verify it is read back correctly from LocalStorage
  await expect(todoHeading).toBeVisible();
});


test('Delete: Should delete a todo from the dashboard', async ({ page }) => {
  // 1. Create a task
  await page.getByRole('textbox', { name: 'Task Title' }).fill('Buy Groceries');
  await page.getByRole('textbox', { name: 'Description' }).fill('Organic whole milk and spinach.');
  await page.getByRole('button', { name: 'Low' }).click();
  await page.getByRole('button', { name: 'Add Task' }).click();

  const todoHeading = page.getByRole('heading', { name: 'Buy Groceries' });
  await expect(todoHeading).toBeVisible();

  // 2. Delete Phase: Click the trash-can delete button
  await page.getByRole('button', { name: 'Delete task' }).click();

  // 3. Verify task is no longer visible on the dashboard
  await expect(todoHeading).not.toBeVisible();
});

test('Update (Edit Content): Should successfully edit a todo and display updated values', async ({ page }) => {
  // 1. Create a task
  await page.getByRole('textbox', { name: 'Task Title' }).fill('Original Task');
  await page.getByRole('textbox', { name: 'Description' }).fill('This is the original task description.');
  await page.getByRole('button', { name: 'Medium' }).click();
  await page.getByRole('button', { name: 'Add Task' }).click();

  const originalHeading = page.getByRole('heading', { name: 'Original Task' });
  await expect(originalHeading).toBeVisible();

  // 2. Click the edit pencil button
  await page.getByRole('button', { name: 'Edit task' }).click();

  // 3. Locate inputs in edit mode, clear them, and fill in new values
  const titleInput = page.locator('input[placeholder="Task Title"]');
  const descTextarea = page.locator('textarea[placeholder="Description"]');
  
  await titleInput.clear();
  await titleInput.fill('Updated Task');
  
  await descTextarea.clear();
  await descTextarea.fill('This is the updated task description.');

  // Select a new priority (High) inside the editor card
  // (We target the priority button that has high class or is in the card. Since there is only one in edit mode, this works perfectly)
  await page.locator('.todo-card-item').getByRole('button', { name: 'High' }).click();

  // Click the save button inside the card
  await page.getByRole('button', { name: 'Save' }).click();

  // 4. Verify updated values are shown
  const updatedHeading = page.getByRole('heading', { name: 'Updated Task' });
  const updatedDesc = page.getByText('This is the updated task description.');
  
  await expect(updatedHeading).toBeVisible();
  await expect(updatedDesc).toBeVisible();
  
  // Verify old values are gone
  await expect(originalHeading).not.toBeVisible();

  // 5. Reload and verify persistence in LocalStorage
  await page.reload();
  await expect(updatedHeading).toBeVisible();
  await expect(updatedDesc).toBeVisible();
});