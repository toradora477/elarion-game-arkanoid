declare module 'howler' {
  export class Howl {
    constructor(options: any);
    play(id?: number): number;
    stop(id?: number): void;
    pause(id?: number): void;
    volume(vol?: number): number;
    loop(loop?: boolean): boolean;
    // ... можешь дописать методы по необходимости
  }

  export namespace Howler {
    function mute(muted: boolean): void;
    function volume(vol?: number): number;
  }
}
