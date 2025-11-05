import { VariableContextProvider } from 'nativewind';
import type { ReactNode } from 'react';
import { useColorScheme } from 'react-native';

const lightTheme = Array.from({ length: 1000 }).reduce(
  (acc: Record<`--${string}`, string>, _, index) => ({
    ...acc,
    [`--random-stuff-${index}`]: '#333',
  }),
  {
    '--foo-primary': '#000',
  } as Record<`--${string}`, string>
);

const darkTheme = Array.from({ length: 1000 }).reduce(
  (acc: Record<`--${string}`, string>, _, index) => ({
    ...acc,
    [`--random-stuff-${index}`]: '#333',
  }),
  {
    '--foo-primary': '#fff',
  } as Record<`--${string}`, string>
);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'dark' ? darkTheme : lightTheme;

  return <VariableContextProvider value={theme}>{children}</VariableContextProvider>;
}
