const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { AdminPage } = require('../pages/AdminPage');
const { credentials, user } = require('../test-data/user');

test.describe.serial('OrangeHRM User Management E2E Flow', () => {
  let page;
  let adminPage;

  test.beforeAll(async ({ browser }) => {
    page = await browser.newPage();
    const loginPage = new LoginPage(page);
    adminPage = new AdminPage(page);

    await loginPage.goto();
    await loginPage.login(credentials.username, credentials.password);
  });

  test.afterAll(async () => {
    await page?.close();
  });

  test('Navigate to the Admin module', async () => {
    await adminPage.goto();
    await expect(page.getByRole('heading', { name: 'System Users' })).toBeVisible();
  });

  test('Add a new user', async () => {
    await adminPage.goto();
    await adminPage.addUser(user);
    await adminPage.searchByUsername(user.originalUsername);
    await expect(adminPage.getUserRow(user.originalUsername)).toBeVisible();
  });

  test('Search the newly created user', async () => {
    await adminPage.goto();
    await adminPage.searchByUsername(user.originalUsername);
    await expect(adminPage.getUserRow(user.originalUsername)).toBeVisible();
  });

  test('Edit all possible user details', async () => {
    await adminPage.goto();
    await adminPage.searchByUsername(user.originalUsername);
    await adminPage.openEditForUser(user.originalUsername);
    await adminPage.editUser(user);
  });

  test('Validate updated user details', async () => {
    await adminPage.goto();
    await adminPage.searchByUsername(user.updatedUsername);
    await expect(adminPage.getUserRow(user.updatedUsername)).toBeVisible();
    await adminPage.expectUpdatedUser(user);
  });

  test('Delete the user', async () => {
    await adminPage.goto();
    await adminPage.searchByUsername(user.updatedUsername);
    await adminPage.deleteUser(user.updatedUsername);
    await adminPage.expectUserNotPresent(user.updatedUsername);
  });
});
