import AudioManager from './audioManager';
import { Howler } from 'howler';

window.addEventListener('click', () => {
  const ctx = (Howler as any).ctx as AudioContext | undefined;
  ctx?.resume();
});

export const audioManager = AudioManager.getInstance();
