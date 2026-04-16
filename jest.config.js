module.exports = {
  testEnvironment: 'node',
  coverageDirectory: 'coverage',
  collectCoverageFrom: ['task-api/src/**/*.js'], // ✅ FIXED PATH
  testMatch: ['**/tests/**/*.test.js'],
};