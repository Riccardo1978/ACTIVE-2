const WEEKDAYS_IT = ['LUN', 'MAR', 'MER', 'GIO', 'VEN', 'SAB', 'DOM'];
const MONTHS_IT = ['GEN', 'FEB', 'MAR', 'APR', 'MAG', 'GIU', 'LUG', 'AGO', 'SET', 'OTT', 'NOV', 'DIC'];
const pad2 = (n) => (n < 10 ? '0' + n : '' + n);

WatchFace({
  _timer: null,
  onInit() { console.log('Active2 WatchFace: Nuovo Quadrante'); },
  build() {
    hmUI.createWidget(hmUI.widget.IMG, { x: 0, y: 0, w: 466, h: 466, src: 'dial_bg_466.png', show_level: hmUI.show_level.ONLY_NORMAL });
    hmUI.createWidget(hmUI.widget.IMG, { x: 0, y: 0, w: 466, h: 466, src: 'dial_aod_466.png', show_level: hmUI.show_level.ONLY_AOD });
    const hhText = hmUI.createWidget(hmUI.widget.TEXT, { x: 99, y: 187, w: 143, h: 92, text_size: 68, color: 0xf8fafc, align_h: hmUI.align.CENTER_H, align_v: hmUI.align.CENTER_V, text: '00', show_level: hmUI.show_level.ONLY_NORMAL });
    const mmText = hmUI.createWidget(hmUI.widget.TEXT, { x: 203, y: 187, w: 143, h: 92, text_size: 68, color: 0x38bdf8, align_h: hmUI.align.CENTER_H, align_v: hmUI.align.CENTER_V, text: '00', show_level: hmUI.show_level.ONLY_NORMAL });
    const ssText = hmUI.createWidget(hmUI.widget.TEXT, { x: 314, y: 218, w: 84, h: 53, text_size: 38, color: 0xf8fafc, align_h: hmUI.align.CENTER_H, align_v: hmUI.align.CENTER_V, text: '00', show_level: hmUI.show_level.ONLY_NORMAL });
    const timeSensor = hmSensor.createSensor(hmSensor.id.TIME);
    const safeSensor = (id) => { try { return hmSensor.createSensor(id); } catch (e) { return null; } };
    const batSensor = safeSensor(hmSensor.id.BATTERY);
    const hrSensor = safeSensor(hmSensor.id.HEART);
    const stepSensor = safeSensor(hmSensor.id.STEP);
    const calSensor = safeSensor(hmSensor.id.CALORIE);
    const stressSensor = safeSensor(hmSensor.id.STRESS);
    const distSensor = safeSensor(hmSensor.id.DISTANCE);

    const updateAll = () => {
      const h = timeSensor.hour;
      hhText.setProperty(hmUI.prop.TEXT, pad2(h));
      mmText.setProperty(hmUI.prop.TEXT, pad2(timeSensor.minute));
      ssText.setProperty(hmUI.prop.TEXT, pad2(timeSensor.second));
    };

    updateAll();
    if (typeof timer !== 'undefined' && timer.createTimer) {
      this._timer = timer.createTimer(0, 1000, updateAll, {});
    }
  },
  onDestroy() {
    if (this._timer && typeof timer !== 'undefined' && timer.stopTimer) {
      timer.stopTimer(this._timer);
    }
  }
});
