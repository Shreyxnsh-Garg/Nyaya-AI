import { AudioRecorder, requestRecordingPermissionsAsync } from 'expo-audio';
const recorder = new AudioRecorder({});
recorder.record();
