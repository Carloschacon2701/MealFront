import { Colors } from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useEffect } from 'react';
import { Dimensions, StyleSheet, TouchableOpacity, View } from 'react-native';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withSpring,
    withTiming,
} from 'react-native-reanimated';

const { width } = Dimensions.get('window');

interface CustomTabBarProps {
  state: any;
  descriptors: any;
  navigation: any;
}

export default function CustomTabBar({ state, descriptors, navigation }: CustomTabBarProps) {
  const tabIcons = {
    'index': 'home-outline',
    'explore': 'bar-chart-outline',
  };

  const tabLabels = {
    'index': 'Dashboard',
    'explore': 'Analytics',
  };

  // Animation values
  const fabScale = useSharedValue(1);
  const fabRotation = useSharedValue(0);
  const indicatorOpacity = useSharedValue(0);

  // Handle initial state and tab changes
  useEffect(() => {
    const currentIndex = state.index;
    if (currentIndex >= 0) {
      indicatorOpacity.value = withSpring(1, { duration: 200 });
    }
  }, [state.index, indicatorOpacity]);

  // FAB animation styles
  const fabAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { scale: fabScale.value },
        { rotate: `${fabRotation.value}deg` },
      ],
    };
  });

  // Indicator animation styles
  const indicatorAnimatedStyle = useAnimatedStyle(() => {
    return {
      opacity: indicatorOpacity.value,
      transform: [{ scale: indicatorOpacity.value }],
    };
  });

  const handleFabPress = () => {
    // Animate FAB press
    fabScale.value = withSpring(0.9, { duration: 100 }, () => {
      fabScale.value = withSpring(1, { duration: 200 });
    });
    
    // Rotate FAB slightly
    fabRotation.value = withTiming(15, { duration: 100 }, () => {
      fabRotation.value = withTiming(0, { duration: 200 });
    });
    
    router.push('/food-analyzer');
  };

  return (
    <View style={styles.container}>
      <View style={styles.tabBar}>
        {state.routes.map((route: any, index: number) => {
          const { options } = descriptors[route.key];
          const label = tabLabels[route.name as keyof typeof tabLabels] || route.name;
          const iconName = tabIcons[route.name as keyof typeof tabIcons] || 'circle-outline';

          const isFocused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              // Animate indicator
              indicatorOpacity.value = withSpring(1, { duration: 200 });
              navigation.navigate(route.name, route.params);
            }
          };

          return (
            <TouchableOpacity
              key={route.key}
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              accessibilityLabel={options.tabBarAccessibilityLabel}
              testID={options.tabBarTestID}
              onPress={onPress}
              style={styles.tab}
            >
              <Ionicons
                name={iconName as any}
                size={24}
                color={isFocused ? Colors.primary[500] : Colors.text.tertiary}
              />
              <View style={styles.tabLabel}>
                <View style={styles.labelContainer}>
                  <View style={[styles.labelText, isFocused && styles.activeLabelText]}>
                    {label}
                  </View>
                  {isFocused && <Animated.View style={[styles.activeIndicator, indicatorAnimatedStyle]} />}
                </View>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Floating Action Button */}
      <Animated.View style={[styles.fab, fabAnimatedStyle]}>
        <TouchableOpacity
          style={styles.fabButton}
          onPress={handleFabPress}
          activeOpacity={0.8}
        >
          <Ionicons name="camera" size={28} color={Colors.text.inverse} />
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    backgroundColor: Colors.background.primary,
    borderTopWidth: 1,
    borderTopColor: Colors.border.light,
  },
  tabBar: {
    flexDirection: 'row',
    height: 60,
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },
  tabLabel: {
    marginTop: 4,
  },
  labelContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  labelText: {
    fontSize: 12,
    fontWeight: '500',
    color: Colors.text.tertiary,
    textAlign: 'center',
  },
  activeLabelText: {
    color: Colors.primary[500],
    fontWeight: '600',
  },
  activeIndicator: {
    position: 'absolute',
    bottom: -6,
    width: 20,
    height: 2,
    borderRadius: 1,
    backgroundColor: Colors.primary[500],
  },
  fab: {
    position: 'absolute',
    top: -30,
    left: width / 2 - 30,
    width: 60,
    height: 60,
    borderRadius: 30,
    elevation: 8,
    shadowColor: Colors.primary[500],
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  fabButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.primary[500],
    alignItems: 'center',
    justifyContent: 'center',
  },
});
