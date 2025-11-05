import { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';

import { ScreenContent } from '@/components/ScreenContent';

export default function Home() {
  const insets = useSafeAreaInsets();
  const [count, setCount] = useState(0);

  return (
    <View className="flex-1 bg-white px-4 dark:bg-black">
      <ScreenContent path="app/index.tsx" title="Home" />

      {/* Memory leak test component */}
      <View key={count} className="items-center justify-center py-8">
        <Text className="text-primary mb-4 animate-pulse text-lg font-semibold">
          Memory Leak Test
        </Text>

        <Pressable
          onPress={() => setCount((c) => c + 1)}
          className="rounded-lg bg-blue-500 px-6 py-3 active:bg-blue-600 dark:bg-red-500 dark:active:bg-red-600">
          <Text className="text-center font-semibold text-white">Clicked {count} times</Text>
        </Pressable>

        <Text className="mt-2 text-sm text-gray-600 dark:text-red-500">
          Each click triggers a re-render with NativeWind styles
        </Text>
      </View>

      <View className={styles.buttonWrapper} style={{ paddingBottom: insets.bottom }}>
        <Button
          title="Show Details"
          onPress={() => router.push({ pathname: '/details', params: { name: 'Dan' } })}
        />
      </View>
    </View>
  );
}

const styles = {
  buttonWrapper: 'w-full',
  container: 'flex flex-1 bg-white px-4',
};
