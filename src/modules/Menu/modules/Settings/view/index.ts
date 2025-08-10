import { Application, Container, Graphics, Text, TextStyle } from 'pixi.js';
import { t } from '../../../../../utils';
import { Locale } from '../../../../../utils/i18n';

class SettingsView {
  private app: Application;
  private container: Container;
  private closeCallback?: () => void;
  private changeCallback?: (settings: SettingsView.SettingsData) => void;
  private settings: SettingsView.SettingsData;

  constructor({ app, settings }: SettingsView.Props) {
    this.app = app;
    this.settings = { ...settings };
    this.container = new Container();
    this.app.stage.addChild(this.container);

    this.render();
  }

  private get translations() {
    return {
      title: t('settings.title'),
      volume: t('settings.volume'),
      difficulty: t('settings.difficulty'),
      difficultyLevels: {
        easy: t('settings.difficultyLevel.easy'),
        medium: t('settings.difficultyLevel.medium'),
        hard: t('settings.difficultyLevel.hard'),
      },
      language: t('settings.language'),
      close: t('settings.close'),
    };
  }

  private render() {
    this.container.removeChildren();

    const tr = this.translations;

    // фон
    const bg = new Graphics().beginFill(0x000000, 0.8).drawRect(0, 0, this.app.screen.width, this.app.screen.height).endFill();
    this.container.addChild(bg);

    // заголовок
    const title = new Text(
      tr.title,
      new TextStyle({
        fontSize: 36,
        fill: 0xffffff,
      }),
    );
    title.x = this.app.screen.width / 2 - title.width / 2;
    title.y = 40;
    this.container.addChild(title);

    // громкость
    const volumeLabel = new Text(`${tr.volume}: ${this.settings.volume}%`, {
      fontSize: 20,
      fill: 0xffffff,
    });
    volumeLabel.x = 100;
    volumeLabel.y = 120;
    this.container.addChild(volumeLabel);

    const sliderBg = new Graphics().beginFill(0x555555).drawRect(100, 160, 300, 10).endFill();
    this.container.addChild(sliderBg);

    const sliderHandle = new Graphics().beginFill(0xffffff).drawCircle(0, 0, 8).endFill();
    sliderHandle.x = 100 + (this.settings.volume / 100) * 300;
    sliderHandle.y = 165;
    sliderHandle.interactive = true;
    sliderHandle.cursor = 'pointer';
    sliderHandle.on('pointerdown', () => {
      const onMove = (moveEvent: any) => {
        const localX = Math.min(Math.max(moveEvent.data.global.x, 100), 400);
        sliderHandle.x = localX;
        this.settings.volume = Math.round(((localX - 100) / 300) * 100);
        volumeLabel.text = `${tr.volume}: ${this.settings.volume}%`;
        this.changeCallback?.(this.settings);
      };
      const onUp = () => {
        this.app.stage.off('pointermove', onMove);
        this.app.stage.off('pointerup', onUp);
      };
      this.app.stage.on('pointermove', onMove);
      this.app.stage.on('pointerup', onUp);
    });
    this.container.addChild(sliderHandle);

    // сложность
    const difficultyLabel = new Text(tr.difficulty, {
      fontSize: 20,
      fill: 0xffffff,
    });
    difficultyLabel.x = 100;
    difficultyLabel.y = 220;
    this.container.addChild(difficultyLabel);

    const difficulties: SettingsView.SettingsData['difficulty'][] = ['easy', 'medium', 'hard'];
    difficulties.forEach((diff, i) => {
      const btn = new Text(tr.difficultyLevels[diff], {
        fontSize: 20,
        fill: diff === this.settings.difficulty ? 0xffff00 : 0xffffff,
      });
      btn.x = 100 + i * 150;
      btn.y = 260;
      btn.interactive = true;
      btn.cursor = 'pointer';
      btn.on('pointerdown', () => {
        this.settings.difficulty = diff;
        this.changeCallback?.(this.settings);
        this.render();
      });
      this.container.addChild(btn);
    });

    // язык
    const languageLabel = new Text(tr.language, {
      fontSize: 20,
      fill: 0xffffff,
    });
    languageLabel.x = 100;
    languageLabel.y = 320;
    this.container.addChild(languageLabel);

    const languages: { code: Locale; name: string }[] = [
      { code: 'en', name: 'English' },
      { code: 'ru', name: 'Русский' },
      { code: 'uk', name: 'Українська' },
    ];

    languages.forEach((lang, i) => {
      const btn = new Text(lang.name, {
        fontSize: 20,
        fill: lang.code === t.getLanguage() ? 0xffff00 : 0xffffff,
      });
      btn.x = 100 + i * 150;
      btn.y = 360;
      btn.interactive = true;
      btn.cursor = 'pointer';
      btn.on('pointerdown', () => {
        t.setLanguage(lang.code);
        this.render();
      });
      this.container.addChild(btn);
    });

    // кнопка закрыть
    const closeBtn = new Text(tr.close, new TextStyle({ fontSize: 24, fill: 0xff0000 }));
    closeBtn.interactive = true;
    closeBtn.cursor = 'pointer';
    closeBtn.x = this.app.screen.width / 2 - closeBtn.width / 2;
    closeBtn.y = this.app.screen.height - 100;
    closeBtn.on('pointerdown', () => {
      this.closeCallback?.();
    });
    this.container.addChild(closeBtn);
  }

  onClose(callback: () => void) {
    this.closeCallback = callback;
  }

  onChange(callback: (settings: SettingsView.SettingsData) => void) {
    this.changeCallback = callback;
  }

  destroy() {
    this.app.stage.removeChild(this.container);
    this.container.destroy({ children: true });
  }
}

declare namespace SettingsView {
  export interface Props {
    app: Application;
    settings: SettingsData;
  }

  export interface SettingsData {
    volume: number;
    difficulty: 'easy' | 'medium' | 'hard';
  }
}

export default SettingsView;
