import { Colors } from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface MealCardProps {
  mealType: string;
  time: string;
  calories: number;
  items: string[];
}

export default function MealCard({ mealType, time, calories, items }: MealCardProps) {
  const getMealIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case 'breakfast':
        return 'sunny-outline';
      case 'lunch':
        return 'sunny-outline';
      case 'dinner':
        return 'moon-outline';
      case 'snack':
        return 'cafe-outline';
      default:
        return 'restaurant-outline';
    }
  };

  const getMealColor = (type: string) => {
    switch (type.toLowerCase()) {
      case 'breakfast':
        return Colors.meal.breakfast;
      case 'lunch':
        return Colors.meal.lunch;
      case 'dinner':
        return Colors.meal.dinner;
      case 'snack':
        return Colors.meal.snack;
      default:
        return Colors.primary[500];
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.mealInfo}>
          <View style={[styles.iconContainer, { backgroundColor: getMealColor(mealType) + '20' }]}>
            <Ionicons 
              name={getMealIcon(mealType) as any} 
              size={20} 
              color={getMealColor(mealType)} 
            />
          </View>
          <Text style={styles.mealType}>{mealType}</Text>
        </View>
        <Text style={styles.time}>{time}</Text>
      </View>
      
      <View style={styles.content}>
        <Text style={styles.calories}>{calories} kcal</Text>
        <Text style={styles.items} numberOfLines={2}>
          {items.join(' • ')}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.background.primary,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border.light,
    shadowColor: Colors.neutral[900],
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  mealInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  mealType: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text.primary,
  },
  time: {
    fontSize: 14,
    color: Colors.text.secondary,
    fontWeight: '400',
  },
  content: {
    marginTop: 4,
  },
  calories: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text.primary,
    marginBottom: 4,
  },
  items: {
    fontSize: 14,
    color: Colors.text.secondary,
    lineHeight: 18,
  },
});
