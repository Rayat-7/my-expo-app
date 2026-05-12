import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { Pressable, SafeAreaView, Text, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { styles } from './styles';


type TimerMode = 'focus' | 'break';

type StoredTimerState = {
  mode: TimerMode;
  timeLeft: number;
  isRunning: boolean;
};

const STORAGE_KEY = 'pomodoro.timer.state';
const FOCUS_DURATION = 1 * 60;
const BREAK_DURATION = 60;

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60)
    .toString()
    .padStart(2, '0');
  const remainingSeconds = (seconds % 60).toString().padStart(2, '0');

  return `${minutes}:${remainingSeconds}`;
}

async function sendCompletionNotification(mode: TimerMode) {
  const title = mode === 'focus' ? 'Focus session complete' : 'Break finished';
  const body = mode === 'focus' ? 'Take a short break.' : 'Time to start a new focus sprint.';

  await Notifications.scheduleNotificationAsync({
    content: {
      title,
      body,
      sound: 'default',
    },
    trigger: null,
  });
}

export default function App() {
  const [mode, setMode] = useState<TimerMode>('focus');
  const [timeLeft, setTimeLeft] = useState(FOCUS_DURATION);
  const [isRunning, setIsRunning] = useState(true);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let mounted = true;

    async function loadState() {
      try {
        const storedState = await AsyncStorage.getItem(STORAGE_KEY);

        if (storedState && mounted) {
          const parsedState = JSON.parse(storedState) as StoredTimerState;

          if (
            (parsedState.mode === 'focus' || parsedState.mode === 'break') &&
            typeof parsedState.timeLeft === 'number' &&
            typeof parsedState.isRunning === 'boolean'
          ) {
            setMode(parsedState.mode);
            setTimeLeft(
              Math.max(
                0,
                Math.min(
                  parsedState.timeLeft,
                  parsedState.mode === 'focus' ? FOCUS_DURATION : BREAK_DURATION,
                ),
              ),
            );
            setIsRunning(true);
          }
        }
      } catch {
        setMode('focus');
        setTimeLeft(FOCUS_DURATION);
        setIsRunning(true);
      } finally {
        if (mounted) {
          setIsReady(true);
        }
      }
    }

    void loadState();

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (!isReady) {
      return;
    }

    const timerState: StoredTimerState = { mode, timeLeft, isRunning };
    void AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(timerState));
  }, [isReady, isRunning, mode, timeLeft]);

  useEffect(() => {
    void Notifications.requestPermissionsAsync();
  }, []);

  useEffect(() => {
    if (!isRunning) {
      return;
    }

    const intervalId = setInterval(() => {
      setTimeLeft((currentSeconds) => {
        if (currentSeconds > 1) {
          return currentSeconds - 1;
        }

        const nextMode: TimerMode = mode === 'focus' ? 'break' : 'focus';
        const nextDuration = nextMode === 'focus' ? FOCUS_DURATION : BREAK_DURATION;

        setMode(nextMode);
        void sendCompletionNotification(mode);

        return nextDuration;
      });
    }, 1000);

    return () => {
      clearInterval(intervalId);
    };
  }, [isRunning, mode]);

  function handleReset() {
    setMode('focus');
    setTimeLeft(FOCUS_DURATION);
    setIsRunning(false);
  }

  function handleSkip() {
    const nextMode: TimerMode = mode === 'focus' ? 'break' : 'focus';
    setMode(nextMode);
    setTimeLeft(nextMode === 'focus' ? FOCUS_DURATION : BREAK_DURATION);
  }

  const title = mode === 'focus' ? 'Focus Time' : 'Break Time';
  const subtitle = mode === 'focus' ? 'Stay focused on your task' : 'Take a short break';
  const isFocusMode = mode === 'focus';

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeArea}>
        <StatusBar style="dark" />
        //top bar
        <View style={styles.topBar}>
          <Text style={styles.topBarText}>Pomodoro Timer</Text>
        </View>
        <View style={styles.container}>
          <Text style={styles.heading}>{title}</Text>
          <Text style={styles.subheading}>{subtitle}</Text>

          <View style={[styles.timerCircle, isFocusMode ? styles.focusAccentBorder : styles.breakAccentBorder]}>
            <Text style={styles.timer}>{formatTime(timeLeft)}</Text>
          </View>

          <View style={styles.controlsRow}>
            <Pressable style={styles.iconButton} onPress={handleReset}>
              <Text style={styles.iconText}>Reset</Text>
            </Pressable>

            <Pressable
              style={[styles.playPauseButton, isFocusMode ? styles.focusAccentBackground : styles.breakAccentBackground]}
              onPress={() => setIsRunning((currentRunning) => !currentRunning)}
            >
              <Text style={styles.playPauseText}>{isRunning ? 'Pause' : 'Start'}</Text>
            </Pressable>

            <Pressable style={styles.iconButton} onPress={handleSkip}>
              <Text style={styles.iconText}>Skip</Text>
            </Pressable>
          </View>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}