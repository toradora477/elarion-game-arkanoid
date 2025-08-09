import { Application, Container, Graphics, Text, TextStyle } from 'pixi.js';

class SettingsView {
  private app: Application;
  private container: Container;
  private closeCallback?: () => void;

  constructor({ app }: SettingsView.Props) {
    this.app = app;
    this.container = new Container();

    // фон
    const bg = new Graphics().beginFill(0x000000, 0.8).drawRect(0, 0, app.screen.width, app.screen.height).endFill();
    this.container.addChild(bg);

    // заголовок
    const title = new Text(
      'Настройки',
      new TextStyle({
        fontSize: 36,
        fill: 0xffffff,
      }),
    );
    title.x = app.screen.width / 2 - title.width / 2;
    title.y = 50;
    this.container.addChild(title);

    // кнопка закрыть
    const closeBtn = new Text(
      '[ Закрыть ]',
      new TextStyle({
        fontSize: 24,
        fill: 0xff0000,
      }),
    );
    closeBtn.interactive = true;
    closeBtn.cursor = 'pointer';
    closeBtn.x = app.screen.width / 2 - closeBtn.width / 2;
    closeBtn.y = app.screen.height - 100;
    closeBtn.on('pointerdown', () => {
      if (this.closeCallback) this.closeCallback();
    });
    this.container.addChild(closeBtn);

    this.app.stage.addChild(this.container);
  }

  onClose(callback: () => void) {
    this.closeCallback = callback;
  }

  destroy() {
    this.app.stage.removeChild(this.container);
    this.container.destroy({ children: true });
  }
}

declare namespace SettingsView {
  export interface Props {
    app: Application;
  }
}

export default SettingsView;
