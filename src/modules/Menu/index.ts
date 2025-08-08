import { Application } from 'pixi.js';
import { Game } from './modules';
import MenuView from './view';

class Menu {
  private app: Application;
  private menuUI: MenuView;

  constructor({ app }: Menu.Props) {
    this.app = app;
    this.menuUI = new MenuView({ app });

    this.menuUI.onStart(() => {
      this.destroy();
      new Game({ app: this.app });
    });

    this.menuUI.onSettings(() => {
      alert('Здесь будут настройки (пока заглушка)');
    });

    this.menuUI.onExit(() => {
      // window.location.reload();
      window.close();
    });
  }

  private destroy() {
    this.menuUI.destroy();
  }
}

declare namespace Menu {
  interface Props {
    app: Application;
  }
}

export default Menu;
