import '../global.css';

import { Stack } from 'expo-router';
import { ThemeProvider } from '@/components/ThemeProvider';

export default function Layout() {
  return (
    <ThemeProvider>
      <Stack>
        <Stack.Screen name="index" options={{ title: 'Home' }} />
        <Stack.Screen name="details" options={{ title: 'Details' }} />
      </Stack>
    </ThemeProvider>
  );
}
