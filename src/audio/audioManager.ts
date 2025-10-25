import { Howl, Howler } from 'howler';

class AudioManager {
  private static instance: AudioManager;
  private currentTrack: Howl | null = null;
  private volume: number = 0.5; // громкость по умолчанию

  private sounds = {
    menu: new Howl({
      src: ['/assets/audio/menu.mp3'],
      loop: true,
      volume: this?.volume ?? 0.5,
    }),
    game: new Howl({
      src: ['/assets/audio/game.mp3'],
      loop: true,
      volume: this?.volume ?? 0.5,
    }),
    // можно добавить другие треки, например "gameOver"
  };

  private constructor() {}

  // Singleton
  public static getInstance(): AudioManager {
    if (!AudioManager.instance) {
      AudioManager.instance = new AudioManager();
    }
    return AudioManager.instance;
  }

  public play(track: keyof typeof this.sounds) {
    if (this.currentTrack) {
      this.currentTrack.stop();
    }
    this.currentTrack = this.sounds[track];
    this.currentTrack.play();
  }

  public stop() {
    if (this.currentTrack) {
      this.currentTrack.stop();
      this.currentTrack = null;
    }
  }

  public setVolume(volume: number) {
    this.volume = Math.min(Math.max(volume, 0), 1); // clamp [0,1]
    Howler.volume(this.volume);
  }

  public getVolume(): number {
    return this.volume;
  }
}

export default AudioManager;
