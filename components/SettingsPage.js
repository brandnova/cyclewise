import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Dimensions,
  ScrollView,
} from 'react-native';
import { ArrowLeft, Lock, Trash2, Shield } from 'lucide-react-native';

const { height } = Dimensions.get('window');

export default function SettingsPage({ onSetPin, onClearAll, onBack, onEditSetup, hasPin }) {
  const [newPin, setNewPin] = useState('');

  const handleSetPin = () => {
    if (newPin.length !== 4) {
      Alert.alert('Invalid PIN', 'Please enter a 4-digit PIN');
      return;
    }

    const savePin = () => {
      onSetPin(newPin);
      Alert.alert('Success', 'PIN has been saved');
      setNewPin('');
    };

    if (hasPin) {
        Alert.alert(
            'Change PIN',
            'Are you sure you want to change your existing PIN?',
            [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Change', onPress: savePin }
            ]
        );
    } else {
        savePin();
    }
  };

  const handleClearAll = () => {
    Alert.alert(
      'Clear All Data',
      'Are you sure you want to delete all your data? This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: onClearAll,
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
      <View style={styles.container}>
        <Text style={styles.title}>Privacy & settings</Text>
        <Text style={styles.subtitle}>Manage your app security and data</Text>

        <View style={styles.card}>
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
                <Shield color="#1F2937" size={20} />
                <Text style={styles.sectionTitle}>Cycle Setup</Text>
            </View>
            <TouchableOpacity 
              style={styles.outlineButton} 
              onPress={onEditSetup} 
              activeOpacity={0.7}
            >
              <Text style={styles.outlineButtonText}>Edit Cycle Dates</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.divider} />

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Lock color="#1F2937" size={20} />
              <Text style={styles.sectionTitle}>Security</Text>
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>
                {hasPin ? 'Change Privacy PIN' : 'Set Privacy PIN'}
              </Text>
              <TextInput
                style={styles.input}
                value={newPin}
                onChangeText={setNewPin}
                keyboardType="numeric"
                maxLength={4}
                secureTextEntry
                placeholder="Enter 4-digit PIN"
                placeholderTextColor="#9CA3AF"
              />
              <Text style={styles.hint}>
                {hasPin ? 'Enter new PIN to override' : 'This PIN will be required to open the app'}
              </Text>
            </View>

            <TouchableOpacity 
              style={styles.button} 
              onPress={handleSetPin} 
              activeOpacity={0.8}
            >
              <Text style={styles.buttonText}>
                {hasPin ? 'Update PIN' : 'Set PIN'}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.divider} />

          <View style={styles.section}>
            <View style={styles.dangerHeader}>
              <Trash2 color="#DC2626" size={24} />
              <Text style={styles.dangerTitle}>Danger Zone</Text>
            </View>
            <Text style={styles.dangerText}>
              This will permanently delete all your cycle data, logs, and settings.
            </Text>

            <TouchableOpacity
              style={styles.clearButton}
              onPress={handleClearAll}
              activeOpacity={0.8}
            >
              <Trash2 color="#FFFFFF" size={20} />
              <Text style={styles.clearButtonText}>Clear all data</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.privacyNote}>
          <Lock color="#6B7280" size={16} />
          <Text style={styles.privacyText}>
            All your data is stored locally on your device and never sent to any server.
          </Text>
        </View>

        <TouchableOpacity style={styles.backButton} onPress={onBack} activeOpacity={0.7}>
          <ArrowLeft color="#6B7280" size={20} />
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  container: {
    minHeight: height - 200,
    paddingHorizontal: 24,
    paddingVertical: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 24,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    marginBottom: 20,
  },
  section: {
    marginBottom: 8,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
  },
  inputContainer: {
    marginBottom: 16,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1F2937',
  },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    padding: 14,
    borderRadius: 10,
    fontSize: 16,
    backgroundColor: '#F9FAFB',
  },
  hint: {
    fontSize: 13,
    color: '#9CA3AF',
    marginTop: 6,
    marginLeft: 4,
  },
  button: {
    backgroundColor: '#1F2937',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#1F2937',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 16,
  },
  outlineButton: {
    borderWidth: 1,
    borderColor: '#DB2777',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  outlineButtonText: {
    color: '#DB2777',
    fontWeight: '700',
    fontSize: 15,
  },
  divider: {
    height: 1,
    backgroundColor: '#F3F4F6',
    marginVertical: 24,
  },
  dangerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  dangerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#DC2626',
  },
  dangerText: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
    marginBottom: 16,
  },
  clearButton: {
    flexDirection: 'row',
    backgroundColor: '#DC2626',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  clearButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 16,
  },
  privacyNote: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#F9FAFB',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  privacyText: {
    fontSize: 13,
    color: '#6B7280',
    flex: 1,
    lineHeight: 18,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 8,
  },
  backText: {
    fontSize: 15,
    color: '#6B7280',
    fontWeight: '500',
  },
});