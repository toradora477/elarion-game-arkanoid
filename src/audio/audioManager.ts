import menuMusic from '../assets/audio/menu.mp3';
import gameMusic from '../assets/audio/game.mp3';
import { Howl, Howler } from 'howler';

class AudioManager {
  private static instance: AudioManager;
  private currentTrack: Howl | null = null;
  private volume: number = 0.5;
  private sounds: Record<string, Howl>;

  private constructor() {
    // создаём звуки внутри конструктора, где this уже доступен
    this.sounds = {
      menu: new Howl({
        src: [menuMusic],
        loop: true,
        volume: this.volume,
      }),
      game: new Howl({
        src: [gameMusic],
        loop: true,
        volume: this.volume,
      }),
      // можно добавить другие треки
    };
  }

  public static getInstance(): AudioManager {
    if (!AudioManager.instance) {
      AudioManager.instance = new AudioManager();
    }
    return AudioManager.instance;
  }

  public play(track: keyof AudioManager['sounds']) {
    if (this.currentTrack) {
      this.currentTrack.stop();
    }
    const newTrack = this.sounds[track];
    if (newTrack) {
      this.currentTrack = newTrack;
      newTrack.play();
    }
  }

  public stop() {
    if (this.currentTrack) {
      this.currentTrack.stop();
      this.currentTrack = null;
    }
  }

  public setVolume(volume: number) {
    this.volume = Math.min(Math.max(volume, 0), 1);
    Howler.volume(this.volume);
  }

  public getVolume(): number {
    return this.volume;
  }
}

export default AudioManager;
