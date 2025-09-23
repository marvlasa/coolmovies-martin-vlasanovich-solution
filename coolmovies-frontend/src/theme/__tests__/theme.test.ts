import { theme } from '..';

describe('MUI Theme', () => {
  it('overrides primary color away from MUI blue', () => {
    expect(theme.palette.primary.main.toLowerCase()).not.toBe('#1976d2');
  });

  it('defines secondary color', () => {
    expect(theme.palette.secondary.main).toBeTruthy();
  });
});

