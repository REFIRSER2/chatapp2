// Theme inspired by KakaoTalk, Discord, and Steam

export const lightColors = {
  // Primary - KakaoTalk Yellow
  primary: '#FEE500',
  primaryDark: '#F5DC00',
  primaryLight: '#FFF099',

  // Secondary - Discord Blurple
  secondary: '#5865F2',
  secondaryDark: '#4752C4',
  secondaryLight: '#7983F5',

  // Accent - Steam Blue
  accent: '#1B2838',
  accentDark: '#171A21',
  accentLight: '#2A475E',

  // Background
  background: '#FFFFFF',
  backgroundSecondary: '#F7F7F7',
  backgroundTertiary: '#EFEFEF',

  // Surface
  surface: '#FFFFFF',
  surfaceOverlay: 'rgba(0, 0, 0, 0.05)',

  // Text
  text: '#191919',
  textSecondary: '#767676',
  textTertiary: '#999999',
  textInverse: '#FFFFFF',

  // Chat Bubbles
  chatBubbleSent: '#FEE500',
  chatBubbleReceived: '#F0F0F0',
  chatBubbleTextSent: '#191919',
  chatBubbleTextReceived: '#191919',

  // Status Colors
  success: '#00C73C',
  error: '#F24822',
  warning: '#FFA900',
  info: '#5865F2',

  // Borders
  border: '#E5E5E5',
  borderLight: '#F0F0F0',

  // Others
  divider: '#E5E5E5',
  shadow: 'rgba(0, 0, 0, 0.1)',
  overlay: 'rgba(0, 0, 0, 0.4)',

  // Status
  online: '#00C73C',
  offline: '#999999',
  away: '#FFA900',
  busy: '#F24822',
};

export const darkColors = {
  // Primary - KakaoTalk Yellow (slightly muted)
  primary: '#FEE500',
  primaryDark: '#E5D000',
  primaryLight: '#FFF099',

  // Secondary - Discord Blurple
  secondary: '#5865F2',
  secondaryDark: '#4752C4',
  secondaryLight: '#7983F5',

  // Accent - Steam Blue
  accent: '#66C0F4',
  accentDark: '#417A9B',
  accentLight: '#8ED0F7',

  // Background - Discord-inspired dark
  background: '#36393F',
  backgroundSecondary: '#2F3136',
  backgroundTertiary: '#202225',

  // Surface
  surface: '#40444B',
  surfaceOverlay: 'rgba(0, 0, 0, 0.2)',

  // Text
  text: '#DCDDDE',
  textSecondary: '#B9BBBE',
  textTertiary: '#72767D',
  textInverse: '#191919',

  // Chat Bubbles
  chatBubbleSent: '#5865F2',
  chatBubbleReceived: '#40444B',
  chatBubbleTextSent: '#FFFFFF',
  chatBubbleTextReceived: '#DCDDDE',

  // Status Colors
  success: '#3BA55D',
  error: '#ED4245',
  warning: '#FAA81A',
  info: '#5865F2',

  // Borders
  border: '#202225',
  borderLight: '#2F3136',

  // Others
  divider: '#2F3136',
  shadow: 'rgba(0, 0, 0, 0.3)',
  overlay: 'rgba(0, 0, 0, 0.7)',

  // Status
  online: '#3BA55D',
  offline: '#747F8D',
  away: '#FAA81A',
  busy: '#ED4245',
};

export type ThemeColors = typeof lightColors;

export default {
  light: lightColors,
  dark: darkColors,
};
