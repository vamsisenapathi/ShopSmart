const reportWebVitals = require('./reportWebVitals').default;

test('reportWebVitals handles valid and invalid inputs', () => {
  expect(() => {
    reportWebVitals(() => {});
    reportWebVitals(null);
    reportWebVitals(undefined);
    reportWebVitals('not a function');
  }).not.toThrow();
});
