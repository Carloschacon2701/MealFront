export const Colors = {
  // Primary Colors
  primary: {
    50: '#F0F9FF',
    100: '#E0F2FE',
    200: '#BAE6FD',
    300: '#7DD3FC',
    400: '#38BDF8',
    500: '#0EA5E9', // Main primary
    600: '#0284C7',
    700: '#0369A1',
    800: '#075985',
    900: '#0C4A6E',
  },

  // Secondary Colors (Accent)
  secondary: {
    50: '#FDF4FF',
    100: '#FAE8FF',
    200: '#F5D0FE',
    300: '#F0ABFC',
    400: '#E879F9',
    500: '#D946EF', // Main secondary
    600: '#C026D3',
    700: '#A21CAF',
    800: '#86198F',
    900: '#701A75',
  },

  // Success Colors
  success: {
    50: '#F0FDF4',
    100: '#DCFCE7',
    200: '#BBF7D0',
    300: '#86EFAC',
    400: '#4ADE80',
    500: '#22C55E', // Main success
    600: '#16A34A',
    700: '#15803D',
    800: '#166534',
    900: '#14532D',
  },

  // Warning Colors
  warning: {
    50: '#FFFBEB',
    100: '#FEF3C7',
    200: '#FDE68A',
    300: '#FCD34D',
    400: '#FBBF24',
    500: '#F59E0B', // Main warning
    600: '#D97706',
    700: '#B45309',
    800: '#92400E',
    900: '#78350F',
  },

  // Error Colors
  error: {
    50: '#FEF2F2',
    100: '#FEE2E2',
    200: '#FECACA',
    300: '#FCA5A5',
    400: '#F87171',
    500: '#EF4444', // Main error
    600: '#DC2626',
    700: '#B91C1C',
    800: '#991B1B',
    900: '#7F1D1D',
  },

  // Neutral Colors
  neutral: {
    50: '#FAFAFA',
    100: '#F5F5F5',
    200: '#E5E5E5',
    300: '#D4D4D4',
    400: '#A3A3A3',
    500: '#737373',
    600: '#525252',
    700: '#404040',
    800: '#262626',
    900: '#171717',
  },

  // Semantic Colors
  background: {
    primary: '#FFFFFF',
    secondary: '#FAFAFA',
    tertiary: '#F5F5F5',
  },

  text: {
    primary: '#171717',
    secondary: '#525252',
    tertiary: '#737373',
    inverse: '#FFFFFF',
  },

  border: {
    light: '#F5F5F5',
    medium: '#E5E5E5',
    dark: '#D4D4D4',
  },

  // App-specific colors
  calorie: {
    ring: '#0EA5E9',
    text: '#171717',
    background: '#F0F9FF',
  },

  meal: {
    breakfast: '#F59E0B',
    lunch: '#22C55E',
    dinner: '#8B5CF6',
    snack: '#EF4444',
  },

  chart: {
    primary: '#0EA5E9',
    secondary: '#D946EF',
    success: '#22C55E',
    warning: '#F59E0B',
    error: '#EF4444',
  },
} as const;

// Theme variants
export const lightTheme = {
  colors: {
    ...Colors,
    background: Colors.background.primary,
    surface: Colors.background.secondary,
    text: Colors.text.primary,
    textSecondary: Colors.text.secondary,
    border: Colors.border.medium,
    primary: Colors.primary[500],
    secondary: Colors.secondary[500],
    success: Colors.success[500],
    warning: Colors.warning[500],
    error: Colors.error[500],
  },
};

export const darkTheme = {
  colors: {
    ...Colors,
    background: Colors.neutral[900],
    surface: Colors.neutral[800],
    text: Colors.text.inverse,
    textSecondary: Colors.neutral[300],
    border: Colors.neutral[700],
    primary: Colors.primary[400],
    secondary: Colors.secondary[400],
    success: Colors.success[400],
    warning: Colors.warning[400],
    error: Colors.error[400],
  },
};

export type ColorTheme = typeof lightTheme;
