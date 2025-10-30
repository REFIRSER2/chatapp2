import colors, { lightColors, darkColors, ThemeColors } from './colors';
import typography from './typography';
import spacing from './spacing';

export interface Theme {
  colors: ThemeColors;
  typography: typeof typography;
  spacing: typeof spacing;
  isDark: boolean;
}

export const lightTheme: Theme = {
  colors: lightColors,
  typography,
  spacing,
  isDark: false,
};

export const darkTheme: Theme = {
  colors: darkColors,
  typography,
  spacing,
  isDark: true,
};

export { colors, typography, spacing };
export type { ThemeColors };

export default {
  light: lightTheme,
  dark: darkTheme,
};
