import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from 'react-native';

export default function LockScreen({ storedPin, onUnlock }) {
  const [pin, setPin] = useState('');
  const [message, setMessage] = useState('');
  const [shakeAnimation] = useState(new Animated.Value(0));

  const shake = () => {
    Animated.sequence([
      Animated.timing(shakeAnimation, { toValue: 10, duration: 100, useNativeDriver: true }),
      Animated.timing(shakeAnimation, { toValue: -10, duration: 100, useNativeDriver: true }),
      Animated.timing(shakeAnimation, { toValue: 10, duration: 100, useNativeDriver: true }),
      Animated.timing(shakeAnimation, { toValue: 0, duration: 100, useNativeDriver: true }),
    ]).start();
  };

  const handleUnlock = () => {
    if (pin === storedPin) {
      setMessage('✅ Correct PIN');
      setTimeout(() => onUnlock(), 500);
    } else {
      setMessage('❌ Incorrect PIN');
      shake();
      setTimeout(() => setMessage(''), 2000);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Enter your PIN</Text>
        <Animated.View style={{ transform: [{ translateX: shakeAnimation }] }}>
          <TextInput
            style={styles.input}
            value={pin}
            onChangeText={setPin}
            keyboardType="numeric"
            maxLength={4}
            secureTextEntry
            placeholder="4-digit PIN"
            placeholderTextColor="#9CA3AF"
          />
        </Animated.View>
        <TouchableOpacity style={styles.button} onPress={handleUnlock}>
          <Text style={styles.buttonText}>Unlock</Text>
        </TouchableOpacity>
        {message ? (
          <Text
            style={[
              styles.message,
              message.includes('✅') ? styles.successMessage : styles.errorMessage,
            ]}
          >
            {message}
          </Text>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    gap: 12,
    width: '80%',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#DB2777',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    padding: 12,
    borderRadius: 8,
    width: 200,
    textAlign: 'center',
    fontSize: 16,
  },
  button: {
    backgroundColor: '#DB2777',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 16,
  },
  message: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 8,
  },
  successMessage: {
    color: '#059669',
  },
  errorMessage: {
    color: '#DC2626',
  },
});