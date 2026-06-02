const uniqueId = Date.now();

module.exports = {
  credentials: {
    username: process.env.ORANGEHRM_USERNAME || 'Admin',
    password: process.env.ORANGEHRM_PASSWORD || 'admin123'
  },
  user: {
    originalUsername: `qa_auto_${uniqueId}`,
    updatedUsername: `qa_updated_${uniqueId}`,
    employeeSearchText: process.env.ORANGEHRM_EMPLOYEE_SEARCH || 'a',
    originalRole: 'ESS',
    updatedRole: 'Admin',
    originalStatus: 'Enabled',
    updatedStatus: 'Disabled',
    password: `Qa@${uniqueId}`,
    updatedPassword: `QaUpdated@${uniqueId}`
  }
};
