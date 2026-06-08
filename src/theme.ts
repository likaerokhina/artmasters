import { createTheme } from '@mantine/core';

export const theme = createTheme({
  fontFamily:
    '"Onest", "Segoe UI", -apple-system, BlinkMacSystemFont, sans-serif',
  headings: {
    fontFamily:
      '"Onest", "Segoe UI", -apple-system, BlinkMacSystemFont, sans-serif',
    fontWeight: '700',
  },
  primaryColor: 'blue',
  radius: {
    xs: '2px',
    sm: '4px',
    md: '6px',
    lg: '8px',
    xl: '8px',
  },
  defaultRadius: 'sm',
  components: {
    Button: {
      defaultProps: {
        radius: 'sm',
      },
    },
    Paper: {
      defaultProps: {
        radius: 'sm',
      },
    },
    TextInput: {
      defaultProps: {
        radius: 'sm',
      },
    },
    Select: {
      defaultProps: {
        radius: 'sm',
      },
    },
    NumberInput: {
      defaultProps: {
        radius: 'sm',
      },
    },
  },
});
