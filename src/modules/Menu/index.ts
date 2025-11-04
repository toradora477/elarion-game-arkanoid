import { Application } from 'pixi.js';
import { audioManager } from '../../audio';
import { Game, Settings } from './modules';
import MenuView from './view';

class Menu {
  private app: Application;
  private menuUI: MenuView;

  constructor({ app }: Menu.Props) {
    this.app = app;
    this.menuUI = new MenuView({ app });

    // * --- Music ---
    audioManager.stop(); // останавливаем, если игра играла что-то
    audioManager.play('menu');

    this.menuUI.onStart(() => {
      this.destroy();

      audioManager.stop();

      new Game({
        app: this.app,
        onClose: () => {
          new Menu({ app: this.app });
        },
      });
    });

    this.menuUI.onSettings(() => {
      this.destroy();
      new Settings({
        app: this.app,
        onClose: () => {
          new Menu({ app: this.app });
        },
      });
    });

    this.menuUI.onExit(() => {
      window.close();
    });
  }

  private destroy() {
    this.menuUI.destroy();
  }
}

declare namespace Menu {
  export interface Props {
    app: Application;
  }
}

export default Menu;
