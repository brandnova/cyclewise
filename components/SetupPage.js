import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  ScrollView,
} from 'react-native';
import { ArrowLeft, Calendar, Clock } from 'lucide-react-native';

const { height } = Dimensions.get('window');

export default function SetupPage({ onSave, onBack, initialSettings }) {
  const [startDate, setStartDate] = useState(
    initialSettings?.start || new Date().toISOString().split('T')[0]
  );
  const [cycleLength, setCycleLength] = useState(
    initialSettings?.cycle?.toString() || '28'
  );
  const [periodLength, setPeriodLength] = useState(
    initialSettings?.period?.toString() || '5'
  );

  const handleSave = () => {
    onSave({
      start: startDate,
      cycle: parseInt(cycleLength, 10),
      period: parseInt(periodLength, 10),
    });
  };

  return (
    <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
      <View style={styles.container}>
        <Text style={styles.title}>Set up your cycle</Text>
        <Text style={styles.subtitle}>This helps us provide accurate predictions</Text>

        <View style={styles.card}>
          <View style={styles.inputGroup}>
            <View style={styles.labelRow}>
              <Calendar color="#DB2777" size={20} />
              <Text style={styles.label}>When did your last period start?</Text>
            </View>
            <TextInput
              style={styles.input}
              value={startDate}
              onChangeText={setStartDate}
              placeholder="YYYY-MM-DD"
              placeholderTextColor="#9CA3AF"
            />
            <Text style={styles.hint}>
              Select the first day you started bleeding
            </Text>
          </View>

          <View style={styles.inputGroup}>
            <View style={styles.labelRow}>
              <Clock color="#DB2777" size={20} />
              <Text style={styles.label}>Average cycle length (days)</Text>
            </View>
            <TextInput
              style={styles.input}
              value={cycleLength}
              onChangeText={setCycleLength}
              keyboardType="numeric"
              placeholder="28 is typical"
              placeholderTextColor="#9CA3AF"
            />
          </View>

          <View style={styles.inputGroup}>
            <View style={styles.labelRow}>
              <Clock color="#DB2777" size={20} />
              <Text style={styles.label}>Period length (days)</Text>
            </View>
            <TextInput
              style={styles.input}
              value={periodLength}
              onChangeText={setPeriodLength}
              keyboardType="numeric"
              placeholder="How long does your period last?"
              placeholderTextColor="#9CA3AF"
            />
          </View>

          <View style={styles.noteContainer}>
            <Text style={styles.note}>
              💡 Don't worry — you can change this later in settings.
            </Text>
          </View>

          <TouchableOpacity style={styles.button} onPress={handleSave} activeOpacity={0.8}>
            <Text style={styles.buttonText}>Save & Continue</Text>
          </TouchableOpacity>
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
  },
  inputGroup: {
    marginBottom: 24,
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
  noteContainer: {
    backgroundColor: '#FEF3C7',
    padding: 12,
    borderRadius: 10,
    marginBottom: 20,
  },
  note: {
    fontSize: 13,
    color: '#92400E',
    lineHeight: 18,
  },
  button: {
    backgroundColor: '#DB2777',
    padding: 16,
    borderRadius: 12,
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
    fontSize: 17,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 20,
    padding: 8,
  },
  backText: {
    fontSize: 15,
    color: '#6B7280',
    fontWeight: '500',
  },
});