export interface BacksoundConfig {
  title: string;
  sourceType: 'youtube' | 'audio_url' | 'uploaded_audio';
  youtubeUrl: string;
  audioUrl: string;
  volume: number; // 0.0 - 1.0
  isEnabled: boolean;
  activeTrackId?: string;
  uploadedFileName?: string;
  uploadedFileSize?: number;
  uploadedAt?: number;
}

export const DEFAULT_BACKSOUND_CONFIG: BacksoundConfig = {
  title: 'Luke Willies - everything works out in the end',
  sourceType: 'youtube',
  youtubeUrl: 'https://www.youtube.com/watch?v=m9OoDla4UmU',
  audioUrl: '/audio/everything-works-out-in-the-end.mp3',
  volume: 0.5,
  isEnabled: true
};
