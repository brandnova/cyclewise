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
import { Picker } from '@react-native-picker/picker';
import { ArrowLeft, ArrowRight, Smile, FileText, Save } from 'lucide-react-native';

const { height } = Dimensions.get('window');

export default function DailyLogPage({ onSave, logs, onNext, onBack }) {
  const today = new Date().toISOString().split('T')[0];
  const existingLog = logs[today] || {};

  const [mood, setMood] = useState(existingLog.mood || '');
  const [symptoms, setSymptoms] = useState(existingLog.symptoms || '');
  const [note, setNote] = useState(existingLog.note || '');

  const handleSave = () => {
    onSave(today, { mood, symptoms, note });
    Alert.alert('Saved', 'Your daily log has been saved 💾');
  };

  return (
    <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
      <View style={styles.container}>
        <Text style={styles.title}>Daily check-in</Text>
        <Text style={styles.subtitle}>
          Optional — helps you notice patterns over time
        </Text>

        <View style={styles.card}>
          <View style={styles.fieldContainer}>
            <View style={styles.labelRow}>
              <Smile color="#DB2777" size={20} />
              <Text style={styles.label}>How do you feel today?</Text>
            </View>
            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={mood}
                onValueChange={setMood}
                style={styles.picker}
              >
                <Picker.Item label="Select mood..." value="" />
                <Picker.Item label="😊 Happy" value="😊 Happy" />
                <Picker.Item label="😔 Low" value="😔 Low" />
                <Picker.Item label="😡 Irritable" value="😡 Irritable" />
                <Picker.Item label="😰 Anxious" value="😰 Anxious" />
                <Picker.Item label="😌 Calm" value="😌 Calm" />
                <Picker.Item label="😴 Tired" value="😴 Tired" />
              </Picker>
            </View>
          </View>

          <View style={styles.fieldContainer}>
            <View style={styles.labelRow}>
              <FileText color="#DB2777" size={20} />
              <Text style={styles.label}>Symptoms</Text>
            </View>
            <TextInput
              style={styles.input}
              value={symptoms}
              onChangeText={setSymptoms}
              placeholder="e.g. cramps, headache, fatigue"
              placeholderTextColor="#9CA3AF"
            />
          </View>

          <View style={styles.fieldContainer}>
            <View style={styles.labelRow}>
              <FileText color="#DB2777" size={20} />
              <Text style={styles.label}>Notes</Text>
            </View>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={note}
              onChangeText={setNote}
              placeholder="Anything you want to remember today?"
              placeholderTextColor="#9CA3AF"
              multiline
              numberOfLines={5}
              textAlignVertical="top"
            />
          </View>

          <TouchableOpacity style={styles.saveButton} onPress={handleSave} activeOpacity={0.8}>
            <Save color="#FFFFFF" size={20} />
            <Text style={styles.saveButtonText}>Save Log</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.navigation}>
          <TouchableOpacity style={styles.backButton} onPress={onBack} activeOpacity={0.7}>
            <ArrowLeft color="#6B7280" size={20} />
            <Text style={styles.backText}>Back</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.nextButton} onPress={onNext} activeOpacity={0.8}>
            <Text style={styles.nextButtonText}>Settings</Text>
            <ArrowRight color="#FFFFFF" size={20} />
          </TouchableOpacity>
        </View>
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
    marginBottom: 24,
  },
  fieldContainer: {
    marginBottom: 20,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1F2937',
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#F9FAFB',
  },
  picker: {
    height: 50,
  },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    padding: 14,
    borderRadius: 10,
    fontSize: 15,
    backgroundColor: '#F9FAFB',
  },
  textArea: {
    height: 120,
    textAlignVertical: 'top',
  },
  saveButton: {
    flexDirection: 'row',
    backgroundColor: '#7C3AED',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    marginTop: 8,
    shadowColor: '#7C3AED',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 17,
  },
  navigation: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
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
  nextButton: {
    flexDirection: 'row',
    backgroundColor: '#DB2777',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    gap: 8,
    shadowColor: '#DB2777',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  nextButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 15,
  },
});