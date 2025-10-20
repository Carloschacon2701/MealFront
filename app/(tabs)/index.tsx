import CalorieRing from '@/components/CalorieRing';
import MealCard from '@/components/MealCard';
import WeeklyChart from '@/components/WeeklyChart';
import { Colors } from '@/constants/colors';
import { useAuth } from '@/contexts/AuthContext';
import { useWeeklyData } from '@/hooks/useWeeklyData';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useEffect } from 'react';
import {
    ActivityIndicator,
    Alert,
    RefreshControl,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withDelay,
    withSpring,
    withTiming,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function DashboardScreen() {
  const { data, isLoading, error, refetch, isRefreshing } = useWeeklyData();
  const { logout } = useAuth();

  // Animation values
  const screenOpacity = useSharedValue(0);
  const headerTranslateY = useSharedValue(-20);
  const calorieRingScale = useSharedValue(0.8);
  const chartOpacity = useSharedValue(0);
  const mealsOpacity = useSharedValue(0);

  // Entrance animations
  useEffect(() => {
    if (!isLoading && data) {
      screenOpacity.value = withTiming(1, { duration: 300 });
      headerTranslateY.value = withSpring(0, { duration: 400 });
      calorieRingScale.value = withSpring(1, { duration: 500 });
      chartOpacity.value = withDelay(200, withTiming(1, { duration: 400 }));
      mealsOpacity.value = withDelay(400, withTiming(1, { duration: 400 }));
    }
  }, [isLoading, data, screenOpacity, headerTranslateY, calorieRingScale, chartOpacity, mealsOpacity]);

  const handleRefresh = () => {
    refetch();
  };

  const handleLogout = () => {
    Alert.alert(
      'Log Out',
      'Are you sure you want to log out?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Log Out',
          style: 'destructive',
          onPress: logout,
        },
      ]
    );
  };

  // Animated styles
  const screenAnimatedStyle = useAnimatedStyle(() => ({
    opacity: screenOpacity.value,
  }));

  const headerAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: headerTranslateY.value }],
  }));

  const calorieRingAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: calorieRingScale.value }],
  }));

  const chartAnimatedStyle = useAnimatedStyle(() => ({
    opacity: chartOpacity.value,
  }));

  const mealsAnimatedStyle = useAnimatedStyle(() => ({
    opacity: mealsOpacity.value,
  }));

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={Colors.primary[500]} />
          <Text style={styles.loadingText}>Loading your data...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Failed to load data</Text>
          <Text style={styles.errorSubtext}>Please try again later</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <Animated.View style={[styles.container, screenAnimatedStyle]}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          style={styles.scrollView}
          refreshControl={
            <RefreshControl refreshing={isRefreshing} onRefresh={handleRefresh} />
          }
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.content}>
            {/* Header */}
            <Animated.View style={[styles.header, headerAnimatedStyle]}>
              <View style={styles.headerContent}>
                <View>
                  <Text style={styles.greeting}>Good morning</Text>
                  <Text style={styles.date}>{new Date().toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    month: 'long', 
                    day: 'numeric' 
                  })}</Text>
                </View>
                <View style={styles.headerButtons}>
                  <TouchableOpacity 
                    style={styles.headerButton} 
                    onPress={() => router.push('/settings')}
                    activeOpacity={0.7}
                  >
                    <Ionicons name="settings-outline" size={24} color={Colors.text.secondary} />
                  </TouchableOpacity>
                  <TouchableOpacity 
                    style={styles.headerButton} 
                    onPress={handleLogout}
                    activeOpacity={0.7}
                  >
                    <Ionicons name="log-out-outline" size={24} color={Colors.text.secondary} />
                  </TouchableOpacity>
                </View>
              </View>
            </Animated.View>

            {/* Calorie Progress Ring */}
            <Animated.View style={[styles.calorieSection, calorieRingAnimatedStyle]}>
              <CalorieRing
                current={data?.currentCalories || 0}
                target={data?.targetCalories || 2000}
              />
            </Animated.View>

            {/* Weekly Chart */}
            {data?.dailyCalories && data?.labels && (
              <Animated.View style={chartAnimatedStyle}>
                <WeeklyChart
                  data={data.dailyCalories}
                  labels={data.labels}
                />
              </Animated.View>
            )}

            {/* Meals Section */}
            <Animated.View style={[styles.mealsSection, mealsAnimatedStyle]}>
              <Text style={styles.sectionTitle}>Today&apos;s Meals</Text>
              {data?.meals?.map((meal) => (
                <MealCard
                  key={meal.id}
                  mealType={meal.mealType}
                  time={meal.time}
                  calories={meal.calories}
                  items={meal.items}
                />
              ))}
            </Animated.View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.primary,
  },
  safeArea: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: Colors.text.secondary,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text.primary,
    marginBottom: 8,
  },
  errorSubtext: {
    fontSize: 14,
    color: Colors.text.secondary,
  },
  header: {
    marginBottom: 32,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  greeting: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.text.primary,
    marginBottom: 4,
  },
  date: {
    fontSize: 16,
    color: Colors.text.secondary,
    fontWeight: '400',
  },
  headerButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  headerButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: Colors.background.secondary,
  },
  calorieSection: {
    alignItems: 'center',
    marginBottom: 32,
  },
  mealsSection: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: Colors.text.primary,
    marginBottom: 16,
  },
});