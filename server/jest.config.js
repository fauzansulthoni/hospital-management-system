// jest.config.js
module.exports = {
    verbose: true,
    testEnvironment: 'node',
    setupFiles: ['dotenv/config'],
    testMatch: ['**/test/**/*.test.js'],
    clearMocks: true,
    collectCoverage: false,
    coverageDirectory: 'coverage',
    coverageReporters: ['text', 'lcov'],
};
