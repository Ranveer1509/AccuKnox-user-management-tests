# AccuKnox User Management Tests

Manual and automated test coverage for the OrangeHRM User Management module.

Application under test: https://opensource-demo.orangehrmlive.com/web/index.php/auth/login

## Covered Scenarios

- Navigate to the Admin module
- Add a new system user
- Search the created user
- Edit user role, employee, status, username, and password
- Validate the updated user details
- Delete the user

## Project Setup

1. Install Node.js 18 or later.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Install Playwright browsers:

   ```bash
   npx playwright install
   ```

## Run Tests

Run the full suite:

```bash
npm test
```

Run headed for debugging:

```bash
npm run test:headed
```

Open the HTML report after a run:

```bash
npm run report
```

## Playwright Version

This project uses `@playwright/test` version `1.60.0`.

## Test Data

The tests generate a unique username at runtime using the current timestamp. OrangeHRM requires an existing employee when creating a user, so the automation selects the first employee returned by the employee autocomplete after typing the configured search text.

Manual test cases are available in:

- `manual-test-cases/OrangeHRM_User_Management_Test_Cases.xlsx`
- `manual-test-cases/OrangeHRM_User_Management_Test_Cases.csv`
