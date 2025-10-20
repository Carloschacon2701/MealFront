import { useQuery } from '@tanstack/react-query';

// Mock data for demonstration
const mockWeeklyData = {
  dailyCalories: [1200, 1350, 1100, 1500, 1800, 1650, 1400],
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  currentCalories: 1250,
  targetCalories: 2000,
  meals: [
    {
      id: '1',
      mealType: 'Breakfast',
      time: '8:30 AM',
      calories: 320,
      items: ['Oatmeal with berries', 'Greek yogurt', 'Coffee']
    },
    {
      id: '2',
      mealType: 'Lunch',
      time: '1:15 PM',
      calories: 450,
      items: ['Grilled chicken salad', 'Quinoa', 'Mixed vegetables']
    },
    {
      id: '3',
      mealType: 'Snack',
      time: '4:00 PM',
      calories: 180,
      items: ['Apple', 'Almonds']
    },
    {
      id: '4',
      mealType: 'Dinner',
      time: '7:45 PM',
      calories: 300,
      items: ['Salmon fillet', 'Steamed broccoli', 'Brown rice']
    }
  ]
};

// Mock API function
const fetchWeeklyData = async () => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  return mockWeeklyData;
};

export const useWeeklyData = () => {
  return useQuery({
    queryKey: ['weeklyData'],
    queryFn: fetchWeeklyData,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });
};
