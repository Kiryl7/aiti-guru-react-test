import { createTheme, rem } from '@mantine/core';

export const theme = createTheme({
  fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif',
  primaryColor: 'indigo',
  primaryShade: 6,
  radius: {
    md: rem(14),
    lg: rem(20),
    xl: rem(28),
  },
  shadows: {
    md: '0 16px 40px rgba(15, 23, 42, 0.08)',
    xl: '0 24px 60px rgba(15, 23, 42, 0.10)',
  },
  headings: {
    fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif',
  },
  components: {
    Button: {
      defaultProps: {
        radius: 'md',
      },
    },
    Paper: {
      defaultProps: {
        radius: 'xl',
        shadow: 'md',
      },
    },
    TextInput: {
      defaultProps: {
        radius: 'md',
      },
    },
    PasswordInput: {
      defaultProps: {
        radius: 'md',
      },
    },
    NumberInput: {
      defaultProps: {
        radius: 'md',
      },
    },
    Modal: {
      defaultProps: {
        radius: 'xl',
        centered: true,
      },
    },
  },
});
