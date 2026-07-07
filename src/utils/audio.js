import { audioMap } from './audioMap.js';

class AudioEngine {
  constructor() {
    this.currentAudio = null;
    this.queue = [];
    this.isPlaying = false;
    this.isMuted = false;
  }

  async getAudioUrl(text) {
    // Check if we have a pre-generated audio file
    if (audioMap[text]) {
      return audioMap[text];
    }
    
    // For dynamic text (e.g., question numbers), we would call ElevenLabs API
    // In production, this would be a serverless function call
    // For now, return null to skip narration for unmapped text
    console.log('No audio mapping for:', text.substring(0, 50));
    return null;
  }

  async play(text, style = 'statement') {
    if (this.isMuted) return;
    
    const url = await this.getAudioUrl(text);
    if (!url) return;
    
    // Stop any currently playing audio
    this.stop();
    
    this.currentAudio = new Audio(url);
    this.isPlaying = true;
    
    return new Promise((resolve) => {
      this.currentAudio.onended = () => {
        this.isPlaying = false;
        this.currentAudio = null;
        resolve();
      };
      
      this.currentAudio.onerror = () => {
        console.error('Audio playback error for:', url);
        this.isPlaying = false;
        this.currentAudio = null;
        resolve();
      };
      
      this.currentAudio.play().catch(err => {
        console.error('Audio play failed:', err);
        this.isPlaying = false;
        resolve();
      });
    });
  }

  stop() {
    if (this.currentAudio) {
      this.currentAudio.pause();
      this.currentAudio.currentTime = 0;
      this.currentAudio = null;
    }
    this.isPlaying = false;
    this.queue = [];
  }

  async narrate(segments, autoplay = true) {
    if (!autoplay || this.isMuted) return;
    
    this.queue = [...segments];
    await this.playQueue();
  }

  async playQueue() {
    while (this.queue.length > 0 && !this.isMuted) {
      const segment = this.queue.shift();
      if (segment && segment.text) {
        await this.play(segment.text, segment.style);
      }
    }
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    if (this.isMuted) {
      this.stop();
    }
    return this.isMuted;
  }

  setMuted(muted) {
    this.isMuted = muted;
    if (muted) {
      this.stop();
    }
  }
}

// Export singleton instance
export const audioEngine = new AudioEngine();

// Helper functions for different narration styles
export function say(text) {
  return { text, style: 'statement' };
}

export function ask(text) {
  return { text, style: 'question' };
}

export function cheer(text) {
  return { text, style: 'celebration' };
}

export function emphasize(text) {
  return { text, style: 'emphasis' };
}

export function think(text) {
  return { text, style: 'thinking' };
}

export function celebrate(text) {
  return { text, style: 'celebration' };
}

export function instruct(text) {
  return { text, style: 'statement' };
}
