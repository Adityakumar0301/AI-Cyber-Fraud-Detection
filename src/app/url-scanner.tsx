
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
  Alert,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';

export default function URLScanner() {
  const [url, setUrl] = useState('');

  const scanURL = () => {
    const input = url.trim();

    if (!input) {
      Alert.alert('URL required', 'Please enter a website address.');
      return;
    }

    const formattedURL = /^https?:\/\//i.test(input)
      ? input
      : `https://${input}`;

    try {
      const parsedURL = new URL(formattedURL);

      if (
        !parsedURL.hostname.includes('.') ||
        parsedURL.hostname.startsWith('.') ||
        parsedURL.hostname.endsWith('.')
      ) {
        throw new Error('Invalid hostname');
      }
    } catch {
      Alert.alert(
        'Invalid URL',
        'Please enter a valid website address, such as example.com.'
      );
      return;
    }

    Alert.alert(
      'URL received',
      'Your URL has passed basic format validation. Machine learning threat detection will be added in a later stage.'
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.header}>
          <Pressable
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <Text style={styles.backText}>←</Text>
          </Pressable>

          <Text style={styles.headerTitle}>URL Scanner</Text>
          <View style={styles.headerSpacer} />
        </View>

        <View style={styles.content}>
          <View style={styles.iconContainer}>
            <Text style={styles.icon}>↗</Text>
          </View>

          <Text style={styles.title}>Check a link</Text>

          <Text style={styles.subtitle}>
            Enter a website address to begin checking it for potential threats.
          </Text>

          <Text style={styles.inputLabel}>WEBSITE ADDRESS</Text>

          <TextInput
            style={styles.input}
            placeholder="example.com"
            placeholderTextColor="#718096"
            value={url}
            onChangeText={setUrl}
            autoCapitalize="none"
            autoCorrect={false}
            keyboardType="url"
            returnKeyType="done"
            onSubmitEditing={scanURL}
          />

          <Pressable
            style={({ pressed }) => [
              styles.scanButton,
              pressed && styles.buttonPressed,
            ]}
            onPress={scanURL}
          >
            <Text style={styles.scanButtonText}>Check URL  →</Text>
          </Pressable>

          <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>Stay alert</Text>
            <Text style={styles.infoText}>
              Never enter passwords or personal information on websites you
              don't trust.
            </Text>
          </View>
        </View>

        <Text style={styles.footer}>
          CYBERSHIELD AI  ·  LINK SECURITY
        </Text>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: '#0B1220',
    paddingHorizontal: 22,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 12,
    paddingBottom: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#17253A',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backText: {
    color: '#FFFFFF',
    fontSize: 23,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  headerSpacer: {
    width: 40,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  iconContainer: {
    width: 58,
    height: 58,
    borderRadius: 17,
    backgroundColor: '#1A3450',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 25,
  },
  icon: {
    color: '#83C9FF',
    fontSize: 31,
    fontWeight: '600',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  subtitle: {
    color: '#9AA8BC',
    fontSize: 13,
    lineHeight: 21,
    marginTop: 10,
    marginBottom: 35,
  },
  inputLabel: {
    color: '#91A2B8',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.3,
    marginBottom: 10,
  },
  input: {
    backgroundColor: '#111D30',
    borderWidth: 1,
    borderColor: '#30435C',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
    color: '#FFFFFF',
    fontSize: 14,
  },
  scanButton: {
    backgroundColor: '#287FC1',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 15,
  },
  buttonPressed: {
    opacity: 0.75,
  },
  scanButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  infoCard: {
    backgroundColor: '#142238',
    borderWidth: 1,
    borderColor: '#263A55',
    borderRadius: 12,
    padding: 16,
    marginTop: 25,
  },
  infoTitle: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  infoText: {
    color: '#9AA8BC',
    fontSize: 11,
    lineHeight: 18,
    marginTop: 6,
  },
  footer: {
    color: '#64738A',
    fontSize: 9,
    textAlign: 'center',
    letterSpacing: 1.2,
    paddingVertical: 20,
  },
});
