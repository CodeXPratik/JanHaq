import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { View, type ViewProps } from 'react-native';

export type ThemedViewProps = ViewProps & {
  lightColor?: string;
  darkColor?: string;
};

export function ThemedView({ style, lightColor, darkColor, ...otherProps }: ThemedViewProps) {
  const theme = useColorScheme() ?? 'light';
  const colorFromProps = { light: lightColor, dark: darkColor }[theme as 'light' | 'dark'];
  const backgroundColor = colorFromProps ?? Colors[theme].background;

  return <View style={[{ backgroundColor }, style]} {...otherProps} />;
}
