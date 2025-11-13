import theme from './theme';

describe('Theme Configuration', () => {
  test('has primary color configuration', () => {
    expect(theme.palette.primary).toBeDefined();
    expect(theme.palette.primary.main).toBe('#1976d2');
    expect(theme.palette.primary.light).toBe('#42a5f5');
    expect(theme.palette.primary.dark).toBe('#1565c0');
  });

  test('has secondary color configuration', () => {
    expect(theme.palette.secondary).toBeDefined();
    expect(theme.palette.secondary.main).toBe('#dc004e');
    expect(theme.palette.secondary.light).toBe('#f50057');
    expect(theme.palette.secondary.dark).toBe('#c51162');
  });

  test('has error color configuration', () => {
    expect(theme.palette.error).toBeDefined();
    expect(theme.palette.error.main).toBe('#f44336');
  });

  test('has warning color configuration', () => {
    expect(theme.palette.warning).toBeDefined();
    expect(theme.palette.warning.main).toBe('#ff9800');
  });

  test('has info color configuration', () => {
    expect(theme.palette.info).toBeDefined();
    expect(theme.palette.info.main).toBe('#2196f3');
  });

  test('has success color configuration', () => {
    expect(theme.palette.success).toBeDefined();
    expect(theme.palette.success.main).toBe('#4caf50');
  });

  test('has grey color configuration', () => {
    expect(theme.palette.grey).toBeDefined();
    expect(theme.palette.grey[100]).toBe('#f5f5f5');
    expect(theme.palette.grey[200]).toBe('#eeeeee');
  });
});