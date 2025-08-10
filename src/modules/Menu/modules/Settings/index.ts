import { Application } from 'pixi.js';
import SettingsView from './view';

class Settings {
  private app: Application;
  private ui: SettingsView;
  private settings: Settings.SettingsData;
  private onCloseCallback?: (settings: Settings.SettingsData) => void;

  constructor({ app, onClose }: Settings.Props) {
    this.app = app;
    this.settings = {
      volume: 50,
      difficulty: 'medium',
    };
    this.onCloseCallback = onClose;

    this.ui = new SettingsView({
      app,
      settings: this.settings,
    });

    this.ui.onChange((newSettings) => {
      this.settings = newSettings;
    });

    this.ui.onClose(() => {
      this.destroy();
      if (this.onCloseCallback) this.onCloseCallback(this.settings);
    });
  }

  private destroy() {
    this.ui.destroy();
  }
}

declare namespace Settings {
  export interface Props {
    app: Application;
    onClose?: (settings: SettingsData) => void;
  }

  export interface SettingsData {
    volume: number;
    difficulty: 'easy' | 'medium' | 'hard';
  }
}

export default Settings;
