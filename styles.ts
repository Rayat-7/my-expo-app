import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f7f7f7',
  },
  container: {
    flex: 1,
    backgroundColor: '#f7f7f7',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: 90,
  },
  heading: {
    color: '#0f172a',
    fontSize: 50,
    fontWeight: '700',
    marginBottom: 10,
  },
  subheading: {
    color: '#6b7280',
    fontSize: 20,
    marginBottom: 30,
  },
  timerCircle: {
    width: 290,
    height: 290,
    borderRadius: 145,
    borderWidth: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f7f7f7',
    marginBottom: 48,
  },
  focusAccentBorder: {
    borderColor: '#7c3aed',
  },
  breakAccentBorder: {
    borderColor: '#3aa757',
  },
  timer: {
    color: '#0f172a',
    fontSize: 72,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  controlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 18,
  },
  iconButton: {
    minWidth: 76,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconText: {
    color: '#4b5563',
    fontSize: 22,
    fontWeight: '500',
  },
  playPauseButton: {
    width: 96,
    height: 96,
    borderRadius: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  focusAccentBackground: {
    backgroundColor: '#7c3aed',
  },
  breakAccentBackground: {
    backgroundColor: '#3a8d48',
  },
  playPauseText: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: '700',
  },
  topBar: {
    backgroundColor: '#ffffff',
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    marginTop: 50,
    color: '#000000',
  },
  topBarText: {
    color: '#000000',
    fontSize: 24,
    fontWeight: '700',
  },
});
