import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { Sparkles } from 'lucide-react-native';

const { height } = Dimensions.get('window');

export default function WelcomePage({ onNext }) {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <Sparkles color="#DB2777" size={64} />
        </View>
        
        <Text style={styles.title}>Welcome 🌸</Text>
        
        <Text style={styles.description}>
          CycleWise helps you understand your menstrual cycle, predict periods,
          and track fertility — privately.
        </Text>

        <View style={styles.warning}>
          <Text style={styles.warningText}>
            ⚠️ Educational only. Not a contraceptive or medical advice.
          </Text>
        </View>

        <TouchableOpacity style={styles.button} onPress={onNext} activeOpacity={0.8}>
          <Text style={styles.buttonText}>Get Started</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: height - 200,
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 32,
  },
  content: {
    alignItems: 'center',
  },
  iconContainer: {
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 16,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 24,
    paddingHorizontal: 16,
  },
  warning: {
    backgroundColor: '#FDF2F8',
    padding: 16,
    borderRadius: 12,
    marginBottom: 32,
    width: '100%',
    borderWidth: 1,
    borderColor: '#FBCFE8',
  },
  warningText: {
    fontSize: 14,
    color: '#BE185D',
    textAlign: 'center',
    lineHeight: 20,
  },
  button: {
    backgroundColor: '#DB2777',
    paddingHorizontal: 40,
    paddingVertical: 16,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
    shadowColor: '#DB2777',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 18,
  },
});