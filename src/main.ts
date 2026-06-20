import {
  bootstrap,
  BT,
  Color32,
  Rect2i,
  Vector2i,
  type HardwareSettings,
  type IBlitTechDemo,
} from 'blit-tech';

interface KeyDef {
  code: string;
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
  pressTimer: number;
  releaseTimer: number;
}

const C_BG = 1;
const C_PANEL = 2;
const C_BORDER = 3;
const C_WHITE = 4;
const C_AMBER = 5;
const C_DIM = 6;
const C_LIT_HELD = 7;
const C_LIT_PRESS = 8;
const C_LIT_RELEASE = 9;

class KeyboardTestDemo implements IBlitTechDemo {
  private palette = null;
  private keys: KeyDef[] = [];
  private lastActionMessage = 'Press any key to test...';
  private frameCount = 0;

  configure(): Partial<HardwareSettings> {
    return {
      displaySize: new Vector2i(320, 240),
      canvasDisplaySize: new Vector2i(960, 720),
      maxCanvasDisplaySize: new Vector2i(960, 720),
      outputUpscaleFilter: 'nearest',
      targetFPS: 60,
    };
  }

  async init(): Promise<boolean> {
    this.palette = BT.paletteCreate(256);
    this.palette.set(C_BG, new Color32(10, 12, 18, 255));
    this.palette.set(C_PANEL, new Color32(24, 28, 38, 255));
    this.palette.set(C_BORDER, new Color32(60, 68, 88, 255));
    this.palette.set(C_WHITE, new Color32(230, 235, 245, 255));
    this.palette.set(C_AMBER, new Color32(245, 180, 80, 255));
    this.palette.set(C_DIM, new Color32(110, 120, 140, 255));
    
    // Held = Green, Pressed = Yellow/Amber, Released = Red
    this.palette.set(C_LIT_HELD, new Color32(75, 210, 120, 255));
    this.palette.set(C_LIT_PRESS, new Color32(255, 230, 80, 255));
    this.palette.set(C_LIT_RELEASE, new Color32(240, 80, 80, 255));

    BT.paletteSet(this.palette);

    this.initKeyboardLayout();
    return true;
  }

  private initKeyboardLayout(): void {
    const keyWidth = 18;
    const keyHeight = 18;
    const gap = 2;
    const pitch = keyWidth + gap;

    // Row 0: Esc + Functions
    this.keys.push({ code: 'Escape', label: 'Esc', x: 10, y: 50, w: 22, h: keyHeight, pressTimer: 0, releaseTimer: 0 });
    const fKeys = ['F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8', 'F9', 'F10', 'F11', 'F12'];
    for (let i = 0; i < 12; i++) {
      let offset = 0;
      if (i >= 4) offset += 6;
      if (i >= 8) offset += 6;
      this.keys.push({
        code: fKeys[i],
        label: fKeys[i],
        x: 38 + i * pitch + offset,
        y: 50,
        w: keyWidth,
        h: keyHeight,
        pressTimer: 0,
        releaseTimer: 0,
      });
    }

    // Row 1: Numbers
    const r1 = [
      { code: 'Backquote', label: '`' },
      { code: 'Digit1', label: '1' },
      { code: 'Digit2', label: '2' },
      { code: 'Digit3', label: '3' },
      { code: 'Digit4', label: '4' },
      { code: 'Digit5', label: '5' },
      { code: 'Digit6', label: '6' },
      { code: 'Digit7', label: '7' },
      { code: 'Digit8', label: '8' },
      { code: 'Digit9', label: '9' },
      { code: 'Digit0', label: '0' },
      { code: 'Minus', label: '-' },
      { code: 'Equal', label: '=' },
    ];
    for (let i = 0; i < r1.length; i++) {
      this.keys.push({
        code: r1[i].code,
        label: r1[i].label,
        x: 10 + i * pitch,
        y: 72,
        w: keyWidth,
        h: keyHeight,
        pressTimer: 0,
        releaseTimer: 0,
      });
    }
    this.keys.push({ code: 'Backspace', label: 'Back', x: 10 + r1.length * pitch, y: 72, w: 38, h: keyHeight, pressTimer: 0, releaseTimer: 0 });

    // Row 2: QWERTY
    const r2 = [
      { code: 'KeyQ', label: 'Q' },
      { code: 'KeyW', label: 'W' },
      { code: 'KeyE', label: 'E' },
      { code: 'KeyR', label: 'R' },
      { code: 'KeyT', label: 'T' },
      { code: 'KeyY', label: 'Y' },
      { code: 'KeyU', label: 'U' },
      { code: 'KeyV', label: 'V' }, // Standard layout check: KeyI is next, but let's do QWERTY
      { code: 'KeyI', label: 'I' },
      { code: 'KeyO', label: 'O' },
      { code: 'KeyP', label: 'P' },
      { code: 'BracketLeft', label: '[' },
      { code: 'BracketRight', label: ']' },
    ];
    // Fix QWERTY list order to standard
    const qwerty = [
      { code: 'KeyQ', label: 'Q' }, { code: 'KeyW', label: 'W' }, { code: 'KeyE', label: 'E' },
      { code: 'KeyR', label: 'R' }, { code: 'KeyT', label: 'T' }, { code: 'KeyY', label: 'Y' },
      { code: 'KeyU', label: 'U' }, { code: 'KeyI', label: 'I' }, { code: 'KeyO', label: 'O' },
      { code: 'KeyP', label: 'P' }, { code: 'BracketLeft', label: '[' }, { code: 'BracketRight', label: ']' },
      { code: 'Backslash', label: '\\' }
    ];
    this.keys.push({ code: 'Tab', label: 'Tab', x: 10, y: 92, w: 27, h: keyHeight, pressTimer: 0, releaseTimer: 0 });
    for (let i = 0; i < qwerty.length; i++) {
      this.keys.push({
        code: qwerty[i].code,
        label: qwerty[i].label,
        x: 39 + i * pitch,
        y: 92,
        w: qwerty[i].code === 'Backslash' ? 29 : keyWidth,
        h: keyHeight,
        pressTimer: 0,
        releaseTimer: 0,
      });
    }

    // Row 3: ASDF
    const asdf = [
      { code: 'KeyA', label: 'A' }, { code: 'KeyS', label: 'S' }, { code: 'KeyD', label: 'D' },
      { code: 'KeyF', label: 'F' }, { code: 'KeyG', label: 'G' }, { code: 'KeyH', label: 'H' },
      { code: 'KeyJ', label: 'J' }, { code: 'KeyK', label: 'K' }, { code: 'KeyL', label: 'L' },
      { code: 'Semicolon', label: ';' }, { code: 'Quote', label: '\'' }
    ];
    this.keys.push({ code: 'CapsLock', label: 'Caps', x: 10, y: 112, w: 32, h: keyHeight, pressTimer: 0, releaseTimer: 0 });
    for (let i = 0; i < asdf.length; i++) {
      this.keys.push({
        code: asdf[i].code,
        label: asdf[i].label,
        x: 44 + i * pitch,
        y: 112,
        w: keyWidth,
        h: keyHeight,
        pressTimer: 0,
        releaseTimer: 0,
      });
    }
    this.keys.push({ code: 'Enter', label: 'Enter', x: 44 + asdf.length * pitch, y: 112, w: 44, h: keyHeight, pressTimer: 0, releaseTimer: 0 });

    // Row 4: ZXCV + ArrowUp
    const zxcv = [
      { code: 'KeyZ', label: 'Z' }, { code: 'KeyX', label: 'X' }, { code: 'KeyC', label: 'C' },
      { code: 'KeyV', label: 'V' }, { code: 'KeyB', label: 'B' }, { code: 'KeyN', label: 'N' },
      { code: 'KeyM', label: 'M' }, { code: 'Comma', label: ',' }, { code: 'Period', label: '.' },
      { code: 'Slash', label: '/' }
    ];
    this.keys.push({ code: 'ShiftLeft', label: 'Shift', x: 10, y: 132, w: 42, h: keyHeight, pressTimer: 0, releaseTimer: 0 });
    for (let i = 0; i < zxcv.length; i++) {
      this.keys.push({
        code: zxcv[i].code,
        label: zxcv[i].label,
        x: 54 + i * pitch,
        y: 132,
        w: keyWidth,
        h: keyHeight,
        pressTimer: 0,
        releaseTimer: 0,
      });
    }
    this.keys.push({ code: 'ShiftRight', label: 'Shift', x: 54 + zxcv.length * pitch, y: 132, w: 14, h: keyHeight, pressTimer: 0, releaseTimer: 0 });
    // Arrow Up aligned above Arrow Down
    this.keys.push({ code: 'ArrowUp', label: '^', x: 268, y: 132, w: keyWidth, h: keyHeight, pressTimer: 0, releaseTimer: 0 });

    // Row 5: Space + Meta + Arrows
    this.keys.push({ code: 'ControlLeft', label: 'Ctrl', x: 10, y: 152, w: 24, h: keyHeight, pressTimer: 0, releaseTimer: 0 });
    this.keys.push({ code: 'MetaLeft', label: 'Win', x: 36, y: 152, w: 18, h: keyHeight, pressTimer: 0, releaseTimer: 0 });
    this.keys.push({ code: 'AltLeft', label: 'Alt', x: 56, y: 152, w: 18, h: keyHeight, pressTimer: 0, releaseTimer: 0 });
    this.keys.push({ code: 'Space', label: 'Space', x: 76, y: 152, w: 96, h: keyHeight, pressTimer: 0, releaseTimer: 0 });
    this.keys.push({ code: 'AltRight', label: 'Alt', x: 174, y: 152, w: 18, h: keyHeight, pressTimer: 0, releaseTimer: 0 });
    this.keys.push({ code: 'MetaRight', label: 'Win', x: 194, y: 152, w: 18, h: keyHeight, pressTimer: 0, releaseTimer: 0 });
    this.keys.push({ code: 'ControlRight', label: 'Ctrl', x: 214, y: 152, w: 24, h: keyHeight, pressTimer: 0, releaseTimer: 0 });

    this.keys.push({ code: 'ArrowLeft', label: '<', x: 248, y: 152, w: keyWidth, h: keyHeight, pressTimer: 0, releaseTimer: 0 });
    this.keys.push({ code: 'ArrowDown', label: 'v', x: 268, y: 152, w: keyWidth, h: keyHeight, pressTimer: 0, releaseTimer: 0 });
    this.keys.push({ code: 'ArrowRight', label: '>', x: 288, y: 152, w: keyWidth, h: keyHeight, pressTimer: 0, releaseTimer: 0 });
  }

  update(): void {
    this.frameCount++;

    // Check all keys for transitions
    for (const key of this.keys) {
      // 1. Edge triggered: Pressed this frame
      if (BT.keyPressed(key.code)) {
        key.pressTimer = 12; // Lit for 12 frames
        this.lastActionMessage = `[PRESSED] code: "${key.code}" at frame ${this.frameCount}`;
      }

      // 2. Edge triggered: Released this frame
      if (BT.keyReleased(key.code)) {
        key.releaseTimer = 12; // Lit for 12 frames
        this.lastActionMessage = `[RELEASED] code: "${key.code}" at frame ${this.frameCount}`;
      }

      // Decrement timers
      if (key.pressTimer > 0) key.pressTimer--;
      if (key.releaseTimer > 0) key.releaseTimer--;
    }
  }

  render(): void {
    BT.clear(C_BG);

    // Title
    BT.systemPrint(new Vector2i(10, 10), C_WHITE, 'BLIT-TECH KEYBOARD DIAGNOSTIC');
    BT.systemPrint(new Vector2i(10, 20), C_DIM, 'Verifying frame-loss and edge-trigger logic');

    // Legend
    BT.systemPrint(new Vector2i(10, 185), C_LIT_HELD, 'HELD (Green)');
    BT.systemPrint(new Vector2i(110, 185), C_LIT_PRESS, 'TRANS_PRESS (Yellow)');
    BT.systemPrint(new Vector2i(230, 185), C_LIT_RELEASE, 'TRANS_RELEASE (Red)');

    // Last action text box
    BT.drawRectFill(new Rect2i(10, 205, 300, 20), C_PANEL);
    BT.drawRect(new Rect2i(10, 205, 300, 20), C_BORDER);
    BT.systemPrint(new Vector2i(16, 211), C_AMBER, this.lastActionMessage);

    // Draw keyboard keys
    for (const key of this.keys) {
      const isDown = BT.keyDown(key.code);
      const isPressed = key.pressTimer > 0;
      const isReleased = key.releaseTimer > 0;

      let color = C_PANEL;
      let textColor = C_DIM;

      if (isDown) {
        color = C_LIT_HELD;
        textColor = C_BG;
      } else if (isPressed) {
        color = C_LIT_PRESS;
        textColor = C_BG;
      } else if (isReleased) {
        color = C_LIT_RELEASE;
        textColor = C_WHITE;
      }

      const rect = new Rect2i(key.x, key.y, key.w, key.h);
      BT.drawRectFill(rect, color);
      BT.drawRect(rect, C_BORDER);

      // Render short key label
      const labelW = BT.systemPrintMeasure(key.label).x;
      const labelH = BT.systemPrintMeasure(key.label).y;
      const lx = key.x + Math.floor((key.w - labelW) / 2);
      const ly = key.y + Math.floor((key.h - labelH) / 2) + 1;
      
      BT.systemPrint(new Vector2i(lx, ly), textColor, key.label);
    }
  }
}

bootstrap(KeyboardTestDemo);
