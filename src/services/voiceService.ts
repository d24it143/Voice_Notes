import * as Speech from 'expo-speech';
import { Audio } from 'expo-av';
import { Platform } from 'react-native';

class VoiceService {
    private recording: Audio.Recording | null = null;
    private isRecordingActive = false;

    async requestPermissions(): Promise<boolean> {
        try {
            const { status } = await Audio.requestPermissionsAsync();
            return status === 'granted';
        } catch (error) {
            console.error('Error requesting permissions:', error);
            return false;
        }
    }

    async startRecording(): Promise<void> {
        try {
            const hasPermission = await this.requestPermissions();
            if (!hasPermission) {
                throw new Error('Microphone permission not granted');
            }

            await Audio.setAudioModeAsync({
                allowsRecordingIOS: true,
                playsInSilentModeIOS: true,
            });

            const { recording } = await Audio.Recording.createAsync(
                Audio.RecordingOptionsPresets.HIGH_QUALITY
            );

            this.recording = recording;
            this.isRecordingActive = true;
        } catch (error) {
            console.error('Error starting recording:', error);
            throw error;
        }
    }

    async stopRecording(): Promise<string | null> {
        try {
            if (!this.recording) {
                return null;
            }

            await this.recording.stopAndUnloadAsync();
            const uri = this.recording.getURI();
            this.recording = null;
            this.isRecordingActive = false;

            return uri;
        } catch (error) {
            console.error('Error stopping recording:', error);
            throw error;
        }
    }

    async transcribeAudio(audioUri: string): Promise<string> {
        try {
            // Mock transcription for now
            // In production, you would send the audio to a speech-to-text service
            // like Google Cloud Speech-to-Text, AWS Transcribe, or Azure Speech

            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 1500));

            // Return mock transcription
            const mockTranscriptions = [
                'Complete the final research synthesis for Project 2',
                'Prepare presentation slides for the team meeting',
                'Review and update the project documentation',
                'Schedule follow-up meetings with stakeholders',
                'Organize lab notes and experimental data',
            ];

            return mockTranscriptions[Math.floor(Math.random() * mockTranscriptions.length)];
        } catch (error) {
            console.error('Error transcribing audio:', error);
            throw error;
        }
    }

    async speak(text: string, options?: { language?: string; pitch?: number; rate?: number }): Promise<void> {
        try {
            const speakOptions: Speech.SpeechOptions = {
                language: options?.language || 'en-US',
                pitch: options?.pitch || 1.0,
                rate: options?.rate || 1.0,
            };

            await Speech.speak(text, speakOptions);
        } catch (error) {
            console.error('Error speaking text:', error);
            throw error;
        }
    }

    async stop(): Promise<void> {
        try {
            await Speech.stop();
        } catch (error) {
            console.error('Error stopping speech:', error);
            throw error;
        }
    }

    isRecording(): boolean {
        return this.isRecordingActive;
    }
}

export default new VoiceService();
