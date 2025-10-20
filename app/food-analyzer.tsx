import { Colors } from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    Alert,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withSpring,
    withTiming,
} from 'react-native-reanimated';

interface AnalysisResult {
  totalCalories: number;
  carbs: number;
  protein: number;
  fat: number;
  vitamins: string[];
}

export default function FoodAnalyzerScreen() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);

  // Animation values
  const screenOpacity = useSharedValue(0);
  const cameraScale = useSharedValue(0.8);
  const resultOpacity = useSharedValue(0);
  const resultScale = useSharedValue(0.9);
  const analyzingOpacity = useSharedValue(0);

  // Screen entrance animation
  useEffect(() => {
    screenOpacity.value = withTiming(1, { duration: 300 });
    cameraScale.value = withSpring(1, { duration: 400 });
  }, [screenOpacity, cameraScale]);

  // Analysis animation
  useEffect(() => {
    if (isAnalyzing) {
      analyzingOpacity.value = withTiming(1, { duration: 200 });
    } else {
      analyzingOpacity.value = withTiming(0, { duration: 200 });
    }
  }, [isAnalyzing, analyzingOpacity]);

  // Result animation
  useEffect(() => {
    if (analysisResult) {
      resultOpacity.value = withTiming(1, { duration: 400 });
      resultScale.value = withSpring(1, { duration: 500 });
    }
  }, [analysisResult, resultOpacity, resultScale]);

  // Animated styles
  const screenAnimatedStyle = useAnimatedStyle(() => ({
    opacity: screenOpacity.value,
  }));

  const cameraAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: cameraScale.value }],
  }));

  const resultAnimatedStyle = useAnimatedStyle(() => ({
    opacity: resultOpacity.value,
    transform: [{ scale: resultScale.value }],
  }));

  const analyzingAnimatedStyle = useAnimatedStyle(() => ({
    opacity: analyzingOpacity.value,
  }));

  const handleSnapPhoto = () => {
    setIsAnalyzing(true);
    
    // Simulate analysis process
    setTimeout(() => {
      setIsAnalyzing(false);
      setAnalysisResult({
        totalCalories: 485,
        carbs: 42,
        protein: 28,
        fat: 18,
        vitamins: ['Vitamin C', 'Vitamin A', 'Iron', 'Calcium']
      });
    }, 3000);
  };

  const handleAddToMeals = () => {
    Alert.alert(
      'Added to Meals',
      'This food has been added to your meal log.',
      [{ text: 'OK', onPress: () => router.back() }]
    );
  };

  return (
    <Animated.View style={[styles.container, screenAnimatedStyle]}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="#000000" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Food Analyzer</Text>
          <View style={styles.placeholder} />
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {!analysisResult ? (
          <View style={styles.cameraSection}>
            <Animated.View style={[styles.cameraPlaceholder, cameraAnimatedStyle]}>
              <View style={styles.cameraIconContainer}>
                <Ionicons name="camera" size={64} color={Colors.primary[500]} />
              </View>
              <Text style={styles.cameraText}>Camera Preview</Text>
            </Animated.View>
            
            <TouchableOpacity
              style={[styles.snapButton, isAnalyzing && styles.snapButtonDisabled]}
              onPress={handleSnapPhoto}
              disabled={isAnalyzing}
            >
              {isAnalyzing ? (
                <Animated.View style={[styles.analyzingContainer, analyzingAnimatedStyle]}>
                  <View style={styles.analyzingDot} />
                  <Text style={styles.analyzingText}>Analyzing...</Text>
                </Animated.View>
              ) : (
                <View style={styles.snapButtonContent}>
                  <Ionicons name="camera" size={20} color={Colors.text.inverse} />
                  <Text style={styles.snapButtonText}>Snap Photo</Text>
                </View>
              )}
            </TouchableOpacity>

            <View style={styles.instructions}>
              <Text style={styles.instructionsTitle}>How it works</Text>
              <Text style={styles.instructionsText}>
                • Position your food in the center of the frame{'\n'}
                • Ensure good lighting for best results{'\n'}
                • Our AI will analyze the nutritional content
              </Text>
            </View>
          </View>
        ) : (
          <Animated.View style={[styles.resultsSection, resultAnimatedStyle]}>
            <View style={styles.resultCard}>
              <Text style={styles.resultTitle}>Analysis Complete</Text>
              
              <View style={styles.caloriesContainer}>
                <Text style={styles.caloriesValue}>{analysisResult.totalCalories}</Text>
                <Text style={styles.caloriesUnit}>kcal</Text>
              </View>

              <View style={styles.macrosContainer}>
                <View style={styles.macroItem}>
                  <View style={[styles.macroIcon, { backgroundColor: Colors.warning[500] + '20' }]}>
                    <Ionicons name="leaf" size={16} color={Colors.warning[500]} />
                  </View>
                  <Text style={styles.macroValue}>{analysisResult.carbs}g</Text>
                  <Text style={styles.macroLabel}>Carbs</Text>
                </View>
                <View style={styles.macroItem}>
                  <View style={[styles.macroIcon, { backgroundColor: Colors.success[500] + '20' }]}>
                    <Ionicons name="fitness" size={16} color={Colors.success[500]} />
                  </View>
                  <Text style={styles.macroValue}>{analysisResult.protein}g</Text>
                  <Text style={styles.macroLabel}>Protein</Text>
                </View>
                <View style={styles.macroItem}>
                  <View style={[styles.macroIcon, { backgroundColor: Colors.error[500] + '20' }]}>
                    <Ionicons name="water" size={16} color={Colors.error[500]} />
                  </View>
                  <Text style={styles.macroValue}>{analysisResult.fat}g</Text>
                  <Text style={styles.macroLabel}>Fat</Text>
                </View>
              </View>

              <View style={styles.vitaminsContainer}>
                <View style={styles.vitaminsHeader}>
                  <View style={[styles.vitaminsIcon, { backgroundColor: Colors.secondary[500] + '20' }]}>
                    <Ionicons name="medical" size={16} color={Colors.secondary[500]} />
                  </View>
                  <Text style={styles.vitaminsTitle}>Vitamins & Minerals</Text>
                </View>
                <View style={styles.vitaminsList}>
                  {analysisResult.vitamins.map((vitamin, index) => (
                    <View key={index} style={[styles.vitaminItem, { backgroundColor: Colors.secondary[500] + '10' }]}>
                      <Ionicons name="checkmark-circle" size={12} color={Colors.secondary[500]} />
                      <Text style={styles.vitaminText}>{vitamin}</Text>
                    </View>
                  ))}
                </View>
              </View>
            </View>

            <TouchableOpacity style={styles.addButton} onPress={handleAddToMeals}>
              <Ionicons name="add-circle" size={20} color={Colors.text.inverse} />
              <Text style={styles.addButtonText}>Add to Meals</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.retakeButton} 
              onPress={() => setAnalysisResult(null)}
            >
              <Ionicons name="refresh" size={16} color={Colors.text.primary} />
              <Text style={styles.retakeButtonText}>Analyze Another</Text>
            </TouchableOpacity>
          </Animated.View>
        )}
        </ScrollView>
      </SafeAreaView>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000000',
  },
  placeholder: {
    width: 40,
  },
  content: {
    flex: 1,
  },
  cameraSection: {
    padding: 20,
    alignItems: 'center',
  },
  cameraPlaceholder: {
    width: '100%',
    height: 300,
    backgroundColor: Colors.background.secondary,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
    borderWidth: 2,
    borderColor: Colors.border.light,
    borderStyle: 'dashed',
  },
  cameraIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.primary[500] + '20',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  cameraText: {
    fontSize: 16,
    color: Colors.text.secondary,
    marginTop: 12,
    fontWeight: '500',
  },
  snapButton: {
    backgroundColor: Colors.primary[500],
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 48,
    marginBottom: 32,
    shadowColor: Colors.primary[500],
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  snapButtonDisabled: {
    backgroundColor: Colors.neutral[300],
    shadowOpacity: 0,
    elevation: 0,
  },
  snapButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  snapButtonText: {
    color: Colors.text.inverse,
    fontSize: 16,
    fontWeight: '600',
  },
  analyzingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  analyzingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FFFFFF',
    marginRight: 8,
  },
  analyzingText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  instructions: {
    width: '100%',
  },
  instructionsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 12,
  },
  instructionsText: {
    fontSize: 14,
    color: '#666666',
    lineHeight: 20,
  },
  resultsSection: {
    padding: 20,
  },
  resultCard: {
    backgroundColor: Colors.background.primary,
    borderRadius: 16,
    padding: 24,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: Colors.border.light,
    shadowColor: Colors.neutral[900],
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  resultTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: Colors.text.primary,
    textAlign: 'center',
    marginBottom: 24,
  },
  caloriesContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  caloriesValue: {
    fontSize: 48,
    fontWeight: '700',
    color: Colors.calorie.ring,
    lineHeight: 56,
  },
  caloriesUnit: {
    fontSize: 16,
    color: Colors.text.secondary,
    fontWeight: '500',
  },
  macrosContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 32,
  },
  macroItem: {
    alignItems: 'center',
    flex: 1,
  },
  macroIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  macroValue: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.text.primary,
    marginBottom: 4,
  },
  macroLabel: {
    fontSize: 12,
    color: Colors.text.secondary,
    fontWeight: '500',
  },
  vitaminsContainer: {
    marginTop: 16,
  },
  vitaminsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 8,
  },
  vitaminsIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  vitaminsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text.primary,
  },
  vitaminsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  vitaminItem: {
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  vitaminText: {
    fontSize: 12,
    color: Colors.text.secondary,
    fontWeight: '500',
  },
  addButton: {
    backgroundColor: Colors.success[500],
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    shadowColor: Colors.success[500],
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  addButtonText: {
    color: Colors.text.inverse,
    fontSize: 16,
    fontWeight: '600',
  },
  retakeButton: {
    backgroundColor: 'transparent',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border.medium,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  retakeButtonText: {
    color: Colors.text.primary,
    fontSize: 16,
    fontWeight: '600',
  },
});
