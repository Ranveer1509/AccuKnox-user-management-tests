const { expect } = require('@playwright/test');

class AdminPage {
  constructor(page) {
    this.page = page;
    this.addButton = page.getByRole('button', { name: 'Add' });
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.resetButton = page.getByRole('button', { name: 'Reset' });
    this.saveButton = page.getByRole('button', { name: 'Save' });
    this.confirmDeleteButton = page.getByRole('button', { name: 'Yes, Delete' });
  }

  async goto() {
    await this.page.goto('/web/index.php/admin/viewSystemUsers', { waitUntil: 'domcontentloaded' });
    await this.page.getByRole('heading', { name: 'System Users' }).waitFor();
  }

  async addUser(user) {
    await this.addButton.click();
    await this.page.getByRole('heading', { name: 'Add User' }).waitFor();
    await this.selectDropdown('User Role', user.originalRole);
    await this.selectEmployee(user.employeeSearchText);
    await this.selectDropdown('Status', user.originalStatus);
    await this.fillByLabel('Username', user.originalUsername);
    await this.fillByLabel('Password', user.password);
    await this.fillByLabel('Confirm Password', user.password);
    await this.saveButton.click();
    await this.expectSuccessToast();
  }

  async searchByUsername(username) {
    await this.page.getByRole('heading', { name: 'System Users' }).waitFor();
    await this.fillByLabel('Username', username);
    await this.searchButton.click();
    await this.getUserRow(username).waitFor({ state: 'visible' });
  }

  async openEditForUser(username) {
    const row = this.getUserRow(username);
    await row.locator('i.bi-pencil-fill').locator('..').click();
    await this.page.getByRole('heading', { name: 'Edit User' }).waitFor();
  }

  async editUser(user) {
    await this.selectDropdown('User Role', user.updatedRole);
    await this.selectDropdown('Status', user.updatedStatus);
    await this.fillByLabel('Username', user.updatedUsername);
    await this.enableChangePassword();
    await this.inputByLabel('Password').waitFor({ state: 'visible' });
    await this.fillByLabel('Password', user.updatedPassword);
    await this.fillByLabel('Confirm Password', user.updatedPassword);
    await this.saveButton.click();
    await this.expectSuccessToast();
  }

  async expectUpdatedUser(user) {
    await this.openEditForUser(user.updatedUsername);
    await expect(this.inputByLabel('Username')).toHaveValue(user.updatedUsername);
    await expect(this.dropdownByLabel('User Role')).toContainText(user.updatedRole);
    await expect(this.dropdownByLabel('Status')).toContainText(user.updatedStatus);
  }

  async deleteUser(username) {
    const row = this.getUserRow(username);
    await row.locator('i.bi-trash').locator('..').click();
    await this.confirmDeleteButton.click();
    await this.expectSuccessToast();
  }

  async expectUserNotPresent(username) {
    await this.fillByLabel('Username', username);
    await this.searchButton.click();
    await expect(this.getUserRow(username)).toHaveCount(0);
  }

  getUserRow(username) {
    return this.page.locator('.oxd-table-card').filter({ hasText: username });
  }

  inputByLabel(label) {
    return this.formGroup(label).locator('input').first();
  }

  dropdownByLabel(label) {
    return this.formGroup(label).locator('.oxd-select-text').first();
  }

  formGroup(label) {
    return this.page.locator('.oxd-input-group').filter({
      has: this.page.getByText(label, { exact: true })
    });
  }

  async fillByLabel(label, value) {
    const input = this.inputByLabel(label);
    await input.click();
    await input.fill(value);
  }

  async selectDropdown(label, option) {
    await this.dropdownByLabel(label).click();
    await this.page.getByRole('option', { name: option }).click();
  }

  async selectEmployee(searchText) {
    const employeeInput = this.page.getByPlaceholder('Type for hints...');
    await employeeInput.fill(searchText);
    const firstOption = this.page.locator('.oxd-autocomplete-option').filter({ hasNotText: 'Searching' }).first();
    await firstOption.waitFor({ state: 'visible' });
    await firstOption.click();
  }

  async enableChangePassword() {
    const checkbox = this.page.getByRole('checkbox', { name: /Yes/ });
    if (!(await checkbox.isChecked())) {
      await this.page
        .locator('.oxd-checkbox-wrapper')
        .filter({ hasText: 'Yes' })
        .locator('.oxd-checkbox-input')
        .click({ force: true });
    }
    await expect(checkbox).toBeChecked();
  }

  async expectSuccessToast() {
    await this.page.locator('.oxd-toast--success').waitFor({ state: 'visible' });
    await this.page.locator('.oxd-toast--success').waitFor({ state: 'hidden' });
  }
}

module.exports = { AdminPage };
