module.exports = {
  testEnvironment: 'jsdom',
  transform: {
    '^.+\\.[jt]sx?$': 'babel-jest',
  },
  transformIgnorePatterns: [
    'node_modules/(?!(@remix-run|react-router|react-router-dom)/)',
  ],
  setupFilesAfterEnv: [
    '<rootDir>/src/setupTests.js'
  ],
  coverageReporters: ['cobertura', 'lcovonly', 'text', 'text-summary', 'clover'],
  coverageThreshold: {
    global: {
      branches: 80,
        functions: 80,
        lines: 80,
        statements: 80
    }
  },
  coveragePathIgnorePatterns: [
    '/node_modules/',
    '/src/mocks/',
    '/src/__mocks__/',
    '/src/index.js',
    '/src/reportWebVitals.js',
    '/src/setupTests.js'
  ],
  moduleDirectories: ['node_modules', 'src'],
  testMatch: ['**/__tests__/**/*.[jt]s?(x)', '**/?(*.)+(spec|test).[jt]s?(x)'],
  moduleNameMapper: {
    '^react-router-dom$': require.resolve('react-router-dom'),
  },
};
