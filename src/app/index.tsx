
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  StatusBar,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.brand}>CYBERSHIELD AI</Text>
            <Text style={styles.tagline}>
              Your digital safety companion
            </Text>
          </View>

          <View style={styles.avatar}>
            <Text style={styles.avatarText}>A</Text>
          </View>
        </View>

        {/* Welcome */}
        <View style={styles.welcome}>
          <Text style={styles.eyebrow}>SECURITY OVERVIEW</Text>
          <Text style={styles.heading}>Stay one step ahead.</Text>
          <Text style={styles.description}>
            Check suspicious links and messages before interacting with them.
          </Text>
        </View>

        {/* Security Status */}
        <View style={styles.statusCard}>
          <View style={styles.statusTop}>
            <View style={styles.statusDot} />
            <Text style={styles.statusLabel}>
              SCANNER INTERFACE READY
            </Text>
          </View>

          <Text style={styles.statusTitle}>
            Your safety starts here.
          </Text>

          <Text style={styles.statusDescription}>
            Choose a scanner to begin checking potential threats.
          </Text>
        </View>

        {/* Security Tools */}
        <Text style={styles.sectionTitle}>Security tools</Text>

        {/* URL Scanner */}
        <Pressable
          style={({ pressed }) => [
            styles.toolCard,
            pressed && styles.pressed,
          ]}
          onPress={() => router.push('/url-scanner')}
        >
          <View style={styles.toolIcon}>
            <Text style={styles.iconText}>↗</Text>
          </View>

          <View style={styles.toolInfo}>
            <Text style={styles.toolTitle}>URL Scanner</Text>
            <Text style={styles.toolDescription}>
              Check links for suspicious patterns.
            </Text>
          </View>

          <Text style={styles.arrow}>→</Text>
        </Pressable>

        {/* SMS Scanner */}
        <Pressable
          style={({ pressed }) => [
            styles.toolCard,
            pressed && styles.pressed,
          ]}
          onPress={() =>
            Alert.alert(
              'Coming Soon',
              'SMS Scanner will be available in the next update.'
            )
          }
        >
          <View style={styles.toolIcon}>
            <Text style={styles.iconText}>✉</Text>
          </View>

          <View style={styles.toolInfo}>
            <Text style={styles.toolTitle}>SMS Scanner</Text>
            <Text style={styles.toolDescription}>
              Identify suspicious messages and scam attempts.
            </Text>
          </View>

          <Text style={styles.arrow}>→</Text>
        </Pressable>

        {/* Statistics */}
        <Text style={styles.sectionTitle}>Your activity</Text>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>Total scans</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>Threats detected</Text>
          </View>
        </View>

        {/* Recent Activity */}
        <View style={styles.activityCard}>
          <Text style={styles.activityTitle}>Recent activity</Text>
          <Text style={styles.activityEmpty}>
            No scans performed yet.
          </Text>
          <Text style={styles.activityHint}>
            Your scan history will appear here.
          </Text>
        </View>

        {/* Footer */}
        <Text style={styles.footer}>
          CYBERSHIELD AI · DIGITAL SAFETY FIRST
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B1220',
  },

  scrollContent: {
    paddingHorizontal: 22,
    paddingBottom: 30,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 15,
    paddingBottom: 30,
  },

  brand: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '800',
    letterSpacing: 1.5,
  },

  tagline: {
    color: '#8793A8',
    fontSize: 12,
    marginTop: 5,
  },

  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#1B2B43',
    alignItems: 'center',
    justifyContent: 'center',
  },

  avatarText: {
    color: '#8CCBFF',
    fontSize: 16,
    fontWeight: '700',
  },

  welcome: {
    marginBottom: 24,
  },

  eyebrow: {
    color: '#62B9F5',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.8,
  },

  heading: {
    color: '#FFFFFF',
    fontSize: 29,
    fontWeight: '700',
    marginTop: 12,
    letterSpacing: -0.7,
  },

  description: {
    color: '#9AA8BC',
    fontSize: 13,
    lineHeight: 21,
    marginTop: 9,
  },

  statusCard: {
    backgroundColor: '#142238',
    borderRadius: 16,
    padding: 19,
    borderWidth: 1,
    borderColor: '#263A55',
    marginBottom: 30,
  },

  statusTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#55D6A0',
    marginRight: 9,
  },

  statusLabel: {
    color: '#8FD9B9',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
  },

  statusTitle: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: '700',
    marginTop: 17,
  },

  statusDescription: {
    color: '#9AA8BC',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 7,
  },

  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 14,
  },

  toolCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#111D30',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#25364D',
    padding: 15,
    marginBottom: 12,
  },

  pressed: {
    opacity: 0.7,
  },

  toolIcon: {
    width: 43,
    height: 43,
    borderRadius: 12,
    backgroundColor: '#1B3450',
    justifyContent: 'center',
    alignItems: 'center',
  },

  iconText: {
    color: '#80C9FF',
    fontSize: 24,
    fontWeight: '600',
  },

  toolInfo: {
    flex: 1,
    marginLeft: 13,
  },

  toolTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },

  toolDescription: {
    color: '#8D9BB0',
    fontSize: 11,
    marginTop: 5,
    lineHeight: 16,
  },

  arrow: {
    color: '#6BBDF4',
    fontSize: 22,
    marginLeft: 8,
  },

  statsRow: {
    flexDirection: 'row',
    marginHorizontal: -5,
    marginBottom: 25,
  },

  statCard: {
    flex: 1,
    backgroundColor: '#111D30',
    borderWidth: 1,
    borderColor: '#25364D',
    borderRadius: 14,
    padding: 17,
    marginHorizontal: 5,
  },

  statNumber: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: '700',
  },

  statLabel: {
    color: '#8D9BB0',
    fontSize: 11,
    marginTop: 6,
  },

  activityCard: {
    backgroundColor: '#111D30',
    borderWidth: 1,
    borderColor: '#25364D',
    borderRadius: 14,
    padding: 17,
  },

  activityTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },

  activityEmpty: {
    color: '#C3CDDA',
    fontSize: 12,
    marginTop: 15,
  },

  activityHint: {
    color: '#77869C',
    fontSize: 11,
    marginTop: 5,
  },

  footer: {
    color: '#64738A',
    fontSize: 9,
    textAlign: 'center',
    letterSpacing: 1.2,
    marginTop: 30,
  },
});
