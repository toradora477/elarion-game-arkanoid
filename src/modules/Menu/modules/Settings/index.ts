import { Application } from 'pixi.js';
import SettingsView from './view';

class Settings {
  private app: Application;
  private ui: SettingsView;
  private onCloseCallback?: () => void;

  constructor({ app, onClose }: Settings.Props) {
    this.app = app;
    this.onCloseCallback = onClose;

    this.ui = new SettingsView({ app });

    this.ui.onClose(() => {
      this.destroy();
      if (this.onCloseCallback) this.onCloseCallback();
    });
  }

  private destroy() {
    this.ui.destroy();
  }
}

declare namespace Settings {
  export interface Props {
    app: Application;
    onClose?: () => void;
  }
}

export default Settings;
